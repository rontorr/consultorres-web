/**
 * Worker de Cloudflare. Los archivos estáticos (dist/) se sirven directamente;
 * este script solo recibe lo que no es un archivo, es decir POST /api/contact.
 *
 * 1. Valida los campos y descarta bots (campo trampa + Cloudflare Turnstile).
 * 2. Envía el mensaje por correo usando la API de Resend (https://resend.com).
 *
 * Variables (Workers & Pages > consultorres-web > Settings > Variables and secrets):
 *   TURNSTILE_SECRET_KEY  Clave secreta de Turnstile.
 *   RESEND_API_KEY        API key de Resend (dominio consultorres.com verificado).
 *   CONTACT_TO            Correo que recibe los mensajes, p. ej. ventas@consultorres.com
 *   CONTACT_FROM          Remitente, p. ej. "Web Consultorres <web@consultorres.com>"
 */

interface Env {
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
}

interface AssetsEnv extends Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
}

const MAX = { name: 120, company: 120, email: 160, phone: 40, interest: 60, message: 4000 } as const;

export default {
  async fetch(request: Request, env: AssetsEnv): Promise<Response> {
    const url = new URL(request.url);

    // Dirección única: https://www.consultorres.com (evita contenido duplicado en Google).
    if (url.hostname === 'consultorres.com' || (url.hostname === 'www.consultorres.com' && url.protocol === 'http:')) {
      url.hostname = 'www.consultorres.com';
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleContact(request, env);
    }

    // Todo lo demás: archivos del sitio (incluye _redirects, _headers y la página 404).
    return env.ASSETS.fetch(request);
  },
};

async function handleContact(request: Request, env: Env): Promise<Response> {
  const origin = new URL(request.url).origin;
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(origin, 400, 'invalid_body', wantsJson);
  }

  const field = (k: keyof typeof MAX) => String(form.get(k) ?? '').trim().slice(0, MAX[k]);
  const data = {
    name: field('name'),
    company: field('company'),
    email: field('email'),
    phone: field('phone'),
    interest: field('interest'),
    message: field('message'),
  };
  const lang = form.get('lang') === 'en' ? 'en' : 'es';

  // Campo trampa: si viene lleno es un bot. Respondemos OK para no darle pistas.
  if (String(form.get('website') ?? '') !== '') return reply(origin, 200, 'ok', wantsJson, lang);

  if (!data.name || !data.company || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !form.get('consent')) {
    return reply(origin, 422, 'invalid_fields', wantsJson, lang);
  }

  // Configuración: informa qué variable falta (solo el nombre, nunca el valor).
  const missing = (['TURNSTILE_SECRET_KEY', 'RESEND_API_KEY', 'CONTACT_TO', 'CONTACT_FROM'] as const).filter(
    (k) => !env[k] || !String(env[k]).trim(),
  );
  if (missing.length) {
    console.error('Faltan variables:', missing.join(', '));
    return reply(origin, 500, `missing_config:${missing.join(',')}`, wantsJson, lang);
  }

  // Turnstile
  const token = String(form.get('cf-turnstile-response') ?? '');
  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET_KEY.trim(),
      response: token,
      remoteip: request.headers.get('CF-Connecting-IP') ?? '',
    }),
  });
  const outcome = (await verify.json()) as { success: boolean; hostname?: string; 'error-codes'?: string[] };
  if (!outcome.success) {
    // Los códigos de Turnstile (p. ej. invalid-input-secret) no revelan nada sensible.
    const codes = (outcome['error-codes'] ?? []).join(',') || (token ? 'unknown' : 'no-token');
    console.error('Turnstile rechazó el envío:', codes, 'token:', token ? 'presente' : 'vacío');
    return reply(origin, 403, `captcha_failed:${codes}`, wantsJson, lang);
  }

  // Correo
  const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const rows = [
    ['Nombre', data.name],
    ['Empresa', data.company],
    ['Correo', data.email],
    ['Teléfono', data.phone || '—'],
    ['Interés', data.interest || '—'],
    ['Idioma', lang],
  ];
  const html = `
    <h2>Nuevo mensaje desde consultorres.com</h2>
    <table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>
    <h3>Mensaje</h3>
    <p style="white-space:pre-wrap">${esc(data.message)}</p>`;

  const send = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: data.email,
      subject: `[Web] ${data.interest || 'Consulta'} – ${data.company}`,
      html,
    }),
  });
  if (!send.ok) {
    const body = await send.text();
    console.error('Resend error', send.status, body);
    let name = '';
    try { name = (JSON.parse(body) as { name?: string }).name ?? ''; } catch {}
    return reply(origin, 502, `send_failed:${send.status}${name ? ':' + name : ''}`, wantsJson, lang);
  }

  return reply(origin, 200, 'ok', wantsJson, lang);
}

/** JSON para el envío con JavaScript; redirección para navegadores sin JavaScript. */
function reply(origin: string, status: number, code: string, json: boolean, lang: 'es' | 'en' = 'es'): Response {
  if (json) {
    return new Response(JSON.stringify({ ok: status === 200, code }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const page = lang === 'en' ? '/en/contact' : '/contacto';
  return Response.redirect(`${origin}${page}?${status === 200 ? 'enviado=1' : `error=${code}`}`, 303);
}

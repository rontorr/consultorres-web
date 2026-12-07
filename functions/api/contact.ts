/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * 1. Valida los campos y descarta bots (campo trampa + Cloudflare Turnstile).
 * 2. Envía el mensaje por correo usando la API de Resend (https://resend.com).
 *
 * Variables de entorno (Cloudflare Pages > Settings > Variables and secrets):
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

type Ctx = { request: Request; env: Env };

const MAX = { name: 120, company: 120, email: 160, phone: 40, interest: 60, message: 4000 } as const;

export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, 'invalid_body', wantsJson);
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
  if (String(form.get('website') ?? '') !== '') return reply(200, 'ok', wantsJson, lang);

  if (!data.name || !data.company || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !form.get('consent')) {
    return reply(422, 'invalid_fields', wantsJson, lang);
  }

  // Turnstile
  const token = String(form.get('cf-turnstile-response') ?? '');
  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: request.headers.get('CF-Connecting-IP') ?? '',
    }),
  });
  const outcome = (await verify.json()) as { success: boolean };
  if (!outcome.success) return reply(403, 'captcha_failed', wantsJson, lang);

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
    console.error('Resend error', send.status, await send.text());
    return reply(502, 'send_failed', wantsJson, lang);
  }

  return reply(200, 'ok', wantsJson, lang);
}

/** JSON para el envío con JavaScript; redirección para navegadores sin JavaScript. */
function reply(status: number, code: string, json: boolean, lang: 'es' | 'en' = 'es'): Response {
  if (json) {
    return new Response(JSON.stringify({ ok: status === 200, code }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const page = lang === 'en' ? '/en/contact' : '/contacto';
  return Response.redirect(`https://www.consultorres.com${page}?${status === 200 ? 'enviado=1' : `error=${code}`}`, 303);
}

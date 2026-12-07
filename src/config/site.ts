/**
 * Datos de la empresa usados en todo el sitio.
 * Los valores marcados con PENDIENTE son provisionales: reemplázalos por los reales
 * (ver PENDIENTES.md en la raíz del proyecto).
 */
export const site = {
  name: 'Consultorres',
  legalName: 'Consultorres S.A.C.',
  url: 'https://www.consultorres.com',
  tagline: 'Business Technology Solutions',

  // PENDIENTE: RUC real
  ruc: '20XXXXXXXXX',

  // PENDIENTE: correo de ventas real
  email: 'ventas@consultorres.com',

  // PENDIENTE: número real en formato internacional, solo dígitos (51 = Perú)
  whatsapp: '51900000000',
  // Cómo se muestra el número en pantalla
  phoneDisplay: '+51 900 000 000',

  // PENDIENTE: confirmar ciudad / dirección a mostrar
  city: 'Lima, Perú',
  address: '',

  // PENDIENTE: URL de agenda (Microsoft Bookings, Google Calendar o Calendly)
  bookingUrl: '',

  social: {
    // PENDIENTE: URL de LinkedIn de la empresa
    linkedin: '',
  },

  /** Clave pública de Cloudflare Turnstile. La de prueba siempre aprueba. */
  turnstileSiteKey:
    import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '1x00000000000000000000AA',

  /** Token de Cloudflare Web Analytics (opcional si se activa desde el panel de Pages). */
  cfAnalyticsToken: import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '',
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

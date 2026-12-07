# Pendientes de contenido

Todo lo que dice **PENDIENTE** / **PENDING** en el sitio es provisional. Busca esas palabras en `src/` para encontrarlo.

## Datos de la empresa — `src/config/site.ts`
- [ ] RUC
- [ ] Correo de ventas
- [ ] Número de WhatsApp (formato `51XXXXXXXXX`) y cómo se muestra
- [ ] Ciudad y dirección (si se muestra)
- [ ] URL de agenda (Microsoft Bookings / Google Calendar / Calendly)
- [ ] URL de LinkedIn

## Marca — `src/assets/brand/`
- [ ] Logo en SVG o PNG en alta resolución (el actual se descargó del sitio de Google Sites, 836 px)
- [ ] Confirmar colores (se usa el azul #002060 del logo)

## Nosotros — `src/i18n/ui.ts` (`aboutPage`)
- [ ] Historia real de la empresa
- [ ] Equipo: nombre, cargo, biografía y foto
- [ ] Certificaciones y alianzas

## TorrDesk VDI — `src/content/services/{es,en}/torrdesk-vdi.md`
- [ ] Confirmar afirmaciones técnicas (registro de accesos, sin puertos expuestos, dispositivos soportados)
- [ ] Plazo típico de implementación
- [ ] Modelo de cobro
- [ ] Capturas de pantalla reales

## TorrDesk GLPI — `src/content/services/{es,en}/torrdesk-glpi.md`
- [ ] Dónde se alojan los datos
- [ ] Qué incluye exactamente el servicio gestionado e integraciones (Entra ID, correo, agente)
- [ ] Modelo de cobro
- [ ] Capturas de pantalla reales

## Casos de éxito — `src/content/cases/`
- [ ] Reemplazar los 2 casos de ejemplo (`sample: true`) por casos reales con resultados medibles.
      Los casos de ejemplo llevan `noindex` y la etiqueta "Caso de ejemplo".

## Legal — `src/content/legal/`
- [ ] Revisión por abogado (Ley 29733), RUC y domicilio

## Traducción al inglés
- [ ] Revisar todos los textos en inglés

## Publicación
- [ ] Cuenta de GitHub y repositorio
- [ ] Cuenta de Cloudflare, proyecto de Pages conectado al repositorio
- [ ] Turnstile: crear widget y cargar `PUBLIC_TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY`
- [ ] Resend: verificar dominio y cargar `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`
- [ ] Activar Cloudflare Web Analytics en el proyecto de Pages
- [ ] Cambiar DNS de consultorres.com a Cloudflare Pages (saber dónde está registrado el dominio)

# consultorres.com

Sitio web de Consultorres S.A.C. construido con [Astro](https://astro.build) y Tailwind CSS, publicado en Cloudflare Workers (archivos estáticos + un pequeño script para el formulario).

## Comandos

| Comando           | Qué hace                                         |
| ----------------- | ------------------------------------------------ |
| `npm install`     | Instala dependencias                             |
| `npm run dev`     | Servidor local en http://localhost:4321          |
| `npm run build`   | Genera el sitio en `dist/`                       |
| `npm run preview` | Sirve `dist/` para revisarlo                     |

Para probar el formulario de contacto en local: copia `.dev.vars.example` a `.dev.vars`, ejecuta `npm run build` y luego `npx wrangler dev`.

## Dónde editar cada cosa

| Qué                                       | Dónde                                         |
| ----------------------------------------- | --------------------------------------------- |
| Datos de contacto, WhatsApp, RUC, agenda  | `src/config/site.ts`                          |
| Textos de Inicio, Servicios, Nosotros, Contacto, menú | `src/i18n/ui.ts` (español e inglés) |
| Páginas TorrDesk VDI / GLPI               | `src/content/services/{es,en}/*.md`           |
| Líneas de consultoría                     | `src/content/consulting/{es,en}/*.md`         |
| Casos de éxito                            | `src/content/cases/{es,en}/*.md`              |
| Blog                                      | `src/content/blog/{es,en}/*.md`               |
| Política de privacidad                    | `src/content/legal/{es,en}/*.md`              |
| Colores y estilos                         | `src/styles/global.css`                       |
| Redirecciones                             | `public/_redirects`                           |

Para agregar un artículo del blog, copia un archivo existente en `src/content/blog/es/` y cambia el título, la fecha y el texto. El nombre del archivo es la URL. Usa `translation:` para enlazarlo con su versión en inglés y `draft: true` para que no se publique.

## Estructura de URLs

Español en la raíz (las mismas URLs del sitio anterior) e inglés bajo `/en`:

- `/` · `/servicios` · `/servicios/torrdesk-vdi` · `/servicios/torrdesk-glpi`
- `/casos` · `/blog` · `/nosotros` · `/contacto` · `/politica-de-privacidad`
- `/en` · `/en/services` · `/en/case-studies` · `/en/blog` · `/en/about` · `/en/contact`

## Formulario de contacto

`worker/index.ts` es el script del Worker: atiende `POST /api/contact` y la página 404; todo lo demás se sirve desde `dist/`. Valida los datos, verifica Cloudflare Turnstile y envía el correo con Resend. Las variables necesarias están documentadas en el propio archivo.

Ver `PENDIENTES.md` para el contenido que falta.

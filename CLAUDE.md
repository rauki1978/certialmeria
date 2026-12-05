# CertiAlmería — Instrucciones del proyecto

**Negocio:** certificados de eficiencia energética. Raúl Cañadas Navarro, Arquitecto Técnico, COAT Almería (antes COAAT) nº 1.440.
**Prioridad comercial:** Almería capital y periferia.
**Objetivo:** más certificados vendidos y rentables. No más tráfico, no más páginas.

> Última actualización: 2026-09-22 (tras la auditoría inicial)

---

## Antes de tocar nada, leer esto

La documentación de negocio y marketing está en dos sitios, y cada nota en uno solo (desde el 2026-11-28).

**En la bóveda de la agencia**, `G:\Mi unidad\AGENCIA MARKETING\01-CERTIALMERIA\` (en GitHub: repo privado `rauki1978/cerebros`, carpeta `AGENCIA MARKETING/01-CERTIALMERIA/`):

| Archivo | Para qué |
|---|---|
| `negocio.md` | **Hechos verificados** y preguntas pendientes. Si un dato no está aquí, no se publica |
| `auditoria-inicial.md` | Los 18 hallazgos con su evidencia y severidad |
| `medicion.md` | Embudo de visita → consulta → cliente → venta |
| `backlog.md` | Tareas priorizadas con criterio de finalización |
| `plan-90-dias.md` | Fases y entregables |

**En este repositorio**, `docs/marketing/`:

| Archivo | Para qué |
|---|---|
| `decisiones.md` | Decisiones **de la web** y su motivo. Añadir una entrada al decidir algo relevante. ⚠️ Desde D10 sus números no son los de `decisiones.md` de la agencia |
| `integracion-app.md` | Contrato con `cee.certialmeria.es`: qué manda la web y qué falta en la aplicación |

No volver a copiar aquí las notas de la agencia: las dos copias se separaron y hubo que juntarlas a mano.

---

## Arquitectura

- **HTML estático**, sin sistema de compilación. 156 páginas publicadas.
- **Cloudflare Pages**, despliegue automático al hacer push a `main`. Dominio: `www.certialmeria.es`.
- La configuración real de servidor está en **`_headers`** y **`_redirects`**. ⚠️ `.htaccess` existe pero **Cloudflare Pages no lo lee**: editarlo no surte ningún efecto.
- Tailwind **precompilado** en `/css/tailwind.min.css`. La `tailwind.config` en línea **no tiene efecto** sin el CDN.
- Portada: `index.html` (~4.000 líneas, CSS y JS en línea). 19 páginas de municipio en `municipios/` y 7 de comarca en `comarcas/` (los otros 84 municipios redirigen a su comarca, D27), 26 artículos en `blog/`.
- Archivos UTF-8 con final de línea LF.

### Formularios y datos
- Portada: formulario de contacto de **una pantalla** con id **`#wizard-form`** (el JS y la medición buscan ese id exacto). Su lógica está en **`/js/portada-form.js`**; en `index.html` no hay JS del formulario.
- Las otras 155 páginas: formulario compartido inyectado por **`/js/lead-form.js`**.
- Los interesados van a **dos destinos a la vez**: la app propia (`cee.certialmeria.es/api/interesados`) **y** copia por email vía Web3Forms. Basta que una funcione. Antispam: Cloudflare Turnstile.
- **Esto funciona bien. No simplificarlo a un solo destino.**
- Desde el 2026-11-28 (D29) la portada **no reserva ni crea expediente**: pide nombre, teléfono, municipio y tipo de inmueble y los manda a `/api/interesados` con `origen: 'asistente'`. Raúl llama, pide lo demás y lo pasa a expediente desde la aplicación. Después de enviar se ofrece, opcional, qué tarde viene mejor (martes o jueves) y un comentario.
- `/js/reserva-visita.js` ya no se carga en ninguna página; se conserva por si vuelve la reserva de hueco.
- Lo que falta está en la aplicación, no aquí: ver `docs/marketing/integracion-app.md`.

### Segundo dominio
`certificadoenergeticoalmeria.com` es del mismo negocio (WordPress) y **lleva la etiqueta de Google Ads**. No tocarlo: ver D8 en `decisiones.md`.

---

## Reglas que no se rompen

### Datos y honestidad
1. **No inventar cifras.** Ni reseñas, ni número de clientes, ni años de experiencia, ni precios, ni ventajas. Si el dato no está en `negocio.md` §1-5 (bóveda de la agencia), no se publica.
2. **El precio es 75 € + IVA = 90,75 €** (ver D10). Donde se anuncie el precio, el «+ IVA» puede ir pequeño pero **el total tiene que estar a la vista**: lo exige el art. 20 del RDL 1/2007. No volver a escribir «IVA incluido» ni «todo incluido»; lo que va incluido es **la tasa y el registro en la Junta de Andalucía**.
3. **Un clic no es una consulta, y una consulta no es una venta.** Ver D3 en `decisiones.md`.

### Contenido
4. **No crear páginas de municipio** copiando una plantilla y cambiando el nombre. Ya hay pares con 100 % de texto idéntico (ver D9).
5. **No eliminar ni redirigir URLs** sin comprobar antes su función y sus datos de rendimiento (ver D4).
6. **No cambiar las URLs establecidas.**
7. Cada página debe tener **canonical propio** (su URL absoluta, con `www` y barra final). Nunca apuntando a la portada: ese fue el error que anulaba 102 páginas.
8. Un solo `<title>`, una sola meta descripción y un solo `<h1>` por página.

### Técnica
9. **No migrar de tecnología** (ver D7). El HTML estático se queda.
10. **No instalar MCP, plugins ni dependencias** sin justificar para qué sirven.
11. **No enviar formularios reales** en las pruebas.
12. Para recomendaciones técnicas, **consultar fuentes oficiales** (Google Search Central, documentación de Cloudflare), no lo que se recuerde.
13. **Preservar lo que ya funciona.** El circuito del formulario, las cabeceras de seguridad de `_headers` y el control de consentimiento de cookies están bien: no desmontarlos.

### Contacto (consistente en todo el sitio)
- Teléfono: **667 451 538** · WhatsApp: `wa.me/34667451538`
- COAT Almería nº **1.440** (en el schema, `alternateName` «COAAT Almería»)
- Zona climática por altitud (CTE DB-HE, Anejo B, Almería): **A4** hasta 100 m, **B4** 101-250, **B3** 251-400, **C3** 401-800, **D3** desde 801. Ver D26

---

## Diseño

- **Desde el 2026-12-05 (D31), toda la web lleva la estética «Etiqueta»:** la portada con `css/estetica-b.css` (todo bajo `body.eb`) y las interiores con `css/etiqueta-interior.css` (todo bajo `html.etq`; cada página nueva necesita la clase `etq` en `<html>` y la línea `<link rel="stylesheet" href="/css/etiqueta-interior.css?v=…">`). Lo que sigue en esta sección describe las clases de Tailwind que hay debajo.
- **Tipografía:** Sofia Sans (texto) y Sofia Sans Extra Condensed 800 (titulares y cifras), alojadas en `/fonts/`, la misma letra que las webs hermanas. Montserrat ya no se ve, aunque las interiores aún la cargan.
- **Colores de la estética:** papel `#F6F5F0`, tinta `#16181A`, verde `#2E8B3A` (oscuro `#1F6B2A`), WhatsApp `#1FA855` y la escala A–G del logo (`#00A651` … `#E5231B`). En Tailwind siguen el verde `#43A047` y `#8BC34A` en `tailwind.config.js` (H18).
- **Naranja `#E65100`:** sólo para distintivos pequeños. **Nunca en botones ni llamadas a la acción.**
- **Tres estilos de botón, y sólo tres:** `.btn-primary` (verde WhatsApp), `.btn-secondary` (blanco con borde), `.btn-link`.
- **Tarjetas:** `.card-unified`. **Secciones:** alternar fondo blanco y claro, sin bloques verdes.
- **WhatsApp es la llamada a la acción principal**; el teléfono, secundaria.
- Radios: 8 / 12 / 16 px. Barra fija de contacto: `#sticky-cta`.
- Menú móvil: `#mobile-menu`, `#mobile-menu-button` (animación de hamburguesa a X con `line1`/`line2`/`line3`).
- FAQ: `toggleFAQ(this)`.

---

## Trampas conocidas (han roto la web antes)

1. **Bloques `<script>` duplicados en `index.html`** que declaran el mismo `const` de primer nivel (`mobileMenuButton`, `observer`, `style`). Los `const` de primer nivel se comparten entre scripts clásicos: el segundo bloque lanza «Identifier already declared» y **muere entero**. Ya rompió el efecto de cabecera y el service worker de la PWA. `node --check` por bloque **no lo detecta**: sólo un navegador real.
   → **Por eso el JS nuevo va en archivos externos compartidos, no en línea.**
2. El formulario de la portada **debe** llamarse `wizard-form`. Una vez se renombró a `order-form` y el envío dejó de funcionar en silencio.
3. Las subpáginas arrastran un `<!-- JavaScript optimizado --><script>` **duplicado y mal cerrado** que rompe el análisis del JS en línea. Otra razón para usar `/js/*.js`.
4. `pruebas index/` son copias de prueba de la portada: **excluir de cualquier edición masiva**.
5. Para ediciones masivas, **usar Python leyendo y escribiendo en bytes**. No usar PowerShell con contenido acentuado: destroza los acentos.
6. Conservar siempre los acentos (á, é, í, ñ…).

---

## Comandos útiles

Comprobar que ningún canonical apunta a la portada (debe devolver sólo `./index.html`):

```bash
grep -rl 'canonical href="https://www.certialmeria.es/">' --include="index.html" . | grep -v node_modules
```

Buscar identificadores de medición sin configurar (debe devolver 0):

```bash
grep -rc "GA_MEASUREMENT_ID\|TU_GOOGLE_BUSINESS_ID" --include="*.html" . | grep -v ":0$"
```

Comprobar coherencia de precio e IVA:

```bash
grep -rn "IVA incluido\|+ IVA" --include="*.html" . | grep -v "pruebas index"
```

Verificar el canonical en producción:

```bash
curl -s https://www.certialmeria.es/certificado-energetico-barato/ | grep canonical
```

Contar páginas sin `<h1>`:

```bash
for f in $(find . -name index.html -not -path "./node_modules/*" -not -path "./pruebas index/*"); do [ $(grep -c "<h1" "$f") -eq 0 ] && echo "$f"; done
```

Medir solapamiento entre páginas de municipio: ver el método de 7-gramas en `auditoria-inicial.md` (H9), en la bóveda de la agencia.

---

## Estado real (2026-09-28)

| | Estado |
|---|---|
| Canonical | ✅ cada página con canonical propio (T1) |
| Analítica | ✅ GA4 `G-BFM9L1F4CW` en `js/consentimiento.js` (T2) |
| Google Ads | ✅ `AW-11552890951` conectada |
| Consentimiento | ✅ aviso único con Consent Mode v2 |
| Reseñas en datos estructurados | ✅ retiradas las 1.000 no verificables (T4) |
| Enlace de pedir reseña | ✅ sin `TU_GOOGLE_BUSINESS_ID` (T7) |
| Precio | ✅ 75 € + IVA en las 156 páginas (T5, ver D10) |
| Reserva de visita | ✅ martes y jueves tarde, coordinada con la agenda de la app |
| Hero móvil | ✅ 1,6 MB PNG → 25 KB WebP (T8) |
| `/contacto/` | ✅ ya no redirige a la portada (T6) |
| Documentación interna | ✅ fuera del alcance público (`_redirects`) |
| Formularios | ✅ funcionan bien (app + email) |
| Seguridad | ✅ cabeceras completas |

**Pendiente en la web:** T14-T16 (canibalización y municipios), que esperan 4-6 semanas de datos de Search Console. T18-T19 (ficha de Google y reseñas) esperan P3.

**Pendiente en la aplicación:** ver `docs/marketing/integracion-app.md`.

### Lo que NO se publica

`docs/` no debe ser accesible desde fuera. Cloudflare Pages sirve todo el repositorio, así que `_redirects` manda `/docs/*`, `/CLAUDE.md`, `/AGENTS.md` y `/README.md` a la portada. **Si se añade documentación nueva fuera de `docs/`, hay que añadirle su regla.** robots.txt no vale para esto: pide que no se indexe, no impide entrar.

El material histórico (auditorías previas contradictorias, scripts de un solo uso, copias de seguridad) está en `docs/historico/`. **Lo vigente es `docs/marketing/` y la carpeta de CertiAlmería en la bóveda de la agencia**; varias afirmaciones del histórico quedaron desmentidas por la auditoría.

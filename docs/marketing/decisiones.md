# Registro de decisiones

> Una entrada por decisión. Se anota **el motivo**, no sólo el resultado, para que en seis meses se sepa por qué se hizo así y se pueda revisar si el motivo cambia.
>
> Formato: fecha · decisión · motivo · alternativas descartadas · cómo se revisará.
>
> **Ojo con los números (2026-11-28).** Esta lista y la de la bóveda de la agencia (`AGENCIA MARKETING/01-CERTIALMERIA/decisiones.md`) son iguales hasta D9 y **distintas desde D10**: el mismo número es otra decisión en cada una. Aquí van las de la web; allí, las de negocio, ficha, Ads y Meta. Al citar una decisión posterior a D9, decir de cuál: «D12 de la web» o «D12 de la agencia».

---

## 2026-09-22 · D1 · La auditoría no modifica nada

**Decisión.** La primera fase se limita a auditar y documentar. No se ha cambiado ni una línea de la web publicada, ni la configuración de despliegue, ni ninguna campaña.

**Motivo.** Lo pidió el encargo, y además es lo correcto: se han encontrado contradicciones de precio y de cobertura que **sólo el propietario puede resolver**. Tocar precios o retirar páginas sin ese dato produciría un daño peor que el problema.

**Estado de Git.** Se conserva íntegro. Único elemento sin seguimiento antes de empezar: el archivo `NUL` (artefacto de una redirección de PowerShell en Windows), que sigue sin tocarse. Los documentos nuevos se limitan a `docs/marketing/` y a `CLAUDE.md`.

---

## 2026-09-22 · D2 · Corregir el canonical es la primera tarea de implementación

**Decisión.** T1 —reescribir el canonical de 102 páginas a su propia URL— va antes que cualquier otra cosa.

**Motivo.** 102 páginas publicadas declaran ser duplicados de la portada, verificado en producción. Entre ellas todas las páginas comerciales, los 31 artículos del blog y unos 50 municipios, incluidos Almería capital, Roquetas de Mar y El Ejido. Mientras esté así, **todo el trabajo de contenido de este proyecto está anulado**: da igual lo bueno que sea el texto, Google consolida las señales en la portada. Es además una corrección mecánica, verificable y de riesgo bajo.

**Alternativas descartadas.**
- *Empezar por la medición (T2).* Es igual de importante, pero depende de que el propietario cree la propiedad GA4. T1 se puede hacer ya, sin esperar a nadie.
- *Empezar por rendimiento o diseño.* Mejoraría la conversión del tráfico que llega, pero el problema mayor es que no llega tráfico a 102 páginas que deberían recibirlo.

**Cómo se revisará.** En Search Console, a las 4-6 semanas: número de páginas indexadas y desaparición del aviso de «duplicada, Google eligió un canónico distinto».

---

## 2026-09-22 · D3 · Un clic en WhatsApp no se cuenta como consulta ni como venta

**Decisión.** En GA4 y en Google Ads, los clics de WhatsApp y de teléfono se registran como **conversión secundaria, sólo observación**. La conversión principal es el formulario enviado (`generate_lead`). Las consultas por teléfono y WhatsApp se cuentan **sólo si se anotan a mano** en la app.

**Motivo.** Un clic sólo demuestra que alguien pulsó un botón: abrir WhatsApp y no escribir es constantísimo. Contarlo como consulta infla los resultados y crea una falsa sensación de que todo va bien. Y hay un daño peor: si se declara como conversión principal en Google Ads, el algoritmo optimiza para conseguir **clics**, no clientes — se acaba pagando más por tráfico que no compra.

**Alternativa descartada.** *Contar los clics como consultas porque es lo fácil de medir.* Produciría cifras bonitas y decisiones equivocadas. Con un precio de 75 € y margen estrecho, un error de atribución en Ads se come la rentabilidad entera.

**Cómo se revisará.** Comparando mensualmente clics de WhatsApp con consultas reales anotadas. La proporción entre ambos dirá cuánto se habría exagerado.

---

## 2026-09-22 · D4 · No se recomienda borrar ni redirigir ninguna página todavía

**Decisión.** Aunque hay canibalización evidente (tres parejas de páginas con la misma intención) y duplicación grave entre municipios (Viator y La Mojonera son literalmente el mismo texto), **no se propone eliminar ni redirigir nada ahora**.

**Motivo.** No hay ni un dato de rendimiento: la web nunca ha medido. Sin saber qué página recibe impresiones y consultas, cualquier consolidación es una apuesta que puede tirar precisamente la que funcionaba. La secuencia correcta es: arreglar el canonical → medir 4-6 semanas → decidir con cifras.

**Alternativa descartada.** *Consolidar ya por criterio técnico.* Habría parecido diligente y habría sido imprudente. El coste de esperar seis semanas es bajo; el de borrar la página equivocada, alto y difícil de revertir.

**Cómo se revisará.** T14, T15 y T16 se ejecutan cuando haya datos de Search Console, y cada decisión se anota aquí **con la cifra que la respalda**.

---

## 2026-09-22 · D5 · Las 1.000 reseñas se retiran aunque no llegue respuesta

**Decisión.** Si no se facilita el número real de reseñas de la ficha de Google (P3), el bloque `aggregateRating` y el distintivo «4.9 Google» **se retiran** de las 159 páginas. No se dejan como están.

**Motivo.** Declarar 1.000 reseñas con una sola reseña anónima visible expone a dos cosas simultáneas: infracción en materia de consumo (el RDL 24/2021, que transpone la Directiva Omnibus, prohíbe expresamente declarar valoraciones falsas) e incumplimiento de la política de datos estructurados de Google, con riesgo de perder resultados enriquecidos o recibir una acción manual. **Retirar el bloque es seguro; mantenerlo no lo es.** Ante la duda, se elige la opción que no expone al negocio.

**Alternativa descartada.** *Dejarlo hasta que haya reseñas reales.* El riesgo corre mientras esté publicado, y la web lleva así al menos desde 2025.

**Cómo se revisará.** Cuando el circuito de reseñas (T7 + T19) produzca valoraciones reales, se repone el bloque con las cifras verdaderas de la ficha.

---

## 2026-09-22 · D6 · No se adopta Higgsfield ni otra herramienta creativa por ahora

**Decisión.** No se incorpora herramienta de generación creativa en los primeros 90 días.

**Motivo.** El cuello de botella no es producir imágenes. Es que 102 páginas no se indexan, que la web no mide nada y que se anuncian reseñas que no existen. Gastar en creatividad antes de resolver eso es gasto sin retorno. Y de fondo: lo que vende este servicio es **la confianza en un técnico colegiado concreto**. Un vídeo de 30 segundos grabado con el móvil, con Raúl explicando qué mide en una visita real, convence más que cualquier pieza generada — y es verdad.

**Cuándo se reconsidera.** Cuando T20 (Google Ads) esté en marcha y siendo rentable, y haga falta variar creatividades. Entonces, sólo para fondos y recursos gráficos, **nunca para simular visitas, inmuebles, clientes ni certificados que no existen**.

---

## 2026-09-22 · D7 · Se mantiene el HTML estático; no se migra de tecnología

**Decisión.** El sitio sigue siendo HTML estático desplegado en Cloudflare Pages. No se propone migración a ningún framework.

**Motivo.** Funciona, es rápido de servir, y ninguno de los problemas encontrados se debe a la tecnología: el canonical mal puesto, el identificador de analítica sin sustituir y las imágenes sin comprimir pasan exactamente igual en cualquier framework. Migrar consumiría semanas y **no arreglaría ni uno** de los hallazgos. Cambiar de tecnología por preferencia es precisamente lo que el encargo prohíbe.

**Lo que sí se propone.** Externalizar a archivos JS compartidos lo que hoy está repetido en 156 HTML —eventos de analítica, sobre todo—, porque los bloques `<script>` duplicados ya han roto la portada dos veces (documentado en `CLAUDE.md`).

**Cuándo se reconsideraría.** Si llegara a hacer falta contenido dinámico real por usuario. Hoy no hace falta.

---

## 2026-09-22 · D8 · No se toca el segundo dominio hasta decidirlo con el propietario

**Decisión.** `certificadoenergeticoalmeria.com` se deja exactamente como está.

**Motivo.** Es del mismo negocio (mismo teléfono, mismo número de colegiado) y **lleva la etiqueta de conversión de Google Ads `AW-11552890951`**, mientras este dominio no tiene ninguna. Es muy probable que el gasto publicitario y todo el histórico de medición estén asociados a ese sitio. Redirigirlo o retirarlo sin planificarlo **puede romper campañas activas y borrar el único histórico que existe**. Es una decisión de negocio, no técnica.

**Cómo se revisará.** P4 y P5. Tres salidas legítimas: unificar con 301 hacia certialmeria.es; mantener el antiguo sólo como landing de Ads con `noindex`; o mantener ambos con áreas claramente separadas. Se decidirá con el propietario y se anotará aquí.

---

## 2026-09-22 · D9 · No se crean más páginas de municipio

**Decisión.** Queda prohibido generar páginas nuevas de municipio a partir de una plantilla cambiando el nombre. Norma incorporada a `CLAUDE.md`.

**Motivo.** Ya ocurrió: 103 páginas con solapamiento medido de hasta el 100 % entre pares (Viator y La Mojonera), mediana de ~370 palabras. Es el patrón que Google trata como contenido de escaso valor, consume presupuesto de rastreo y no aporta señal local. Repetirlo agravaría el problema que hay que arreglar.

**Lo que sí se hará.** Contenido realmente específico para el grupo prioritario del negocio —Almería capital y periferia—, con datos que no podrían aparecer en otra página: zona climática aplicable, tipología constructiva de la zona, barrios, plazos y desplazamiento reales.

---

## 2026-09-28 · D10 · El precio es 75 € + IVA, con el total a la vista

**Decisión.** Respondida P1: el precio es **75 € + IVA**, o sea **90,75 €**. Se unifica en las 156 páginas. El «+ IVA» va en letra pequeña, como pidió el propietario, pero **siempre acompañado del total** (90,75 €) donde se anuncia el precio. En la caja del formulario que dice «Total», el importe grande es 90,75 € y debajo, pequeño, «75 € + IVA». Se retira toda referencia a «IVA incluido» y «todo incluido», y en su lugar se dice lo que de verdad va incluido: **la tasa y el registro en la Junta de Andalucía**.

**Motivo.** «75 € IVA incluido» convivía con «75 € + IVA» en la misma página, y la frase que el cliente aceptaba al enviar el formulario era la equivocada. Sobre el tamaño: el art. 20 del RDL 1/2007 exige que al consumidor se le anuncie el precio total con impuestos. «75 €» grande con «+ IVA» diminuto y sin total es el patrón que la norma persigue. Añadir el total al lado mantiene el gancho comercial del 75 y deja el anuncio defendible. Se le advirtió al propietario y aceptó esta forma.

Además, «todo incluido» era ambiguo justo en lo que importaba: la gente lo leía como «IVA incluido». Decir «tasa y registro en la Junta incluidos» es más concreto, es verdad, y es precisamente la ventaja frente a quien cobra el registro aparte.

**Alternativa descartada.** *Poner 90,75 € como precio principal.* Es la opción más conservadora legalmente, pero pierde el reclamo del 75 €, que es el eje de toda la web y de las páginas de «barato» y «75 euros». La solución mixta cumple sin tirar el posicionamiento.

**Cómo se revisará.** Si algún cliente reclama por el precio, revisar si el total estaba visible en el punto donde decidió.

---

## 2026-09-28 · D11 · El formulario vende la reserva del hueco, no un descuento

**Decisión.** El asistente pasa a funcionar como reserva: el cliente elige **día y hora concretos** de visita (martes y jueves por la tarde) y el hueco queda a su nombre. Se anuncian cuatro ventajas de reservar por el formulario: eliges día y hora, precio cerrado por escrito, confirmación por WhatsApp y email, y no pagas nada ahora.

**Motivo.** El propietario pidió «que dé la impresión de que si se rellena por formulario te sale mejor». Las cuatro ventajas anunciadas son **reales y estructurales**: por teléfono hay que cuadrar agenda, por formulario el hueco se coge en el momento. No hace falta inventar un descuento para que el formulario sea la mejor opción, y por tanto no se inventa.

**Alternativa descartada.** *Anunciar un precio mejor por formulario.* Habría dado el mismo empujón, pero o es real —y entonces hay dos precios que mantener y facturar— o es falso, y anunciar una ventaja inexistente es práctica comercial desleal además de romper la regla 1 del `CLAUDE.md`. Si el propietario quiere un descuento real por formulario, se implementa, pero tiene que ser real y respetarse al facturar.

**Cómo se revisará.** Comparando en GA4 las consultas que entran por formulario frente a las de teléfono y WhatsApp, una vez haya volumen.

---

## 2026-09-28 · D12 · Se pide DNI y referencia catastral, y el DNI se valida

**Decisión.** El formulario pide **DNI/NIE** (con comprobación de la letra en el navegador) y la **referencia catastral** pasa de opcional a obligatoria, con enlace a la Sede del Catastro para encontrarla. Ambos van en el paso que corresponde: el DNI con los datos personales, la referencia con los del inmueble.

**Motivo.** Los dos son imprescindibles para inscribir el certificado en el registro de la Junta a nombre del cliente, así que pedirlos tarde obliga a volver a llamar. Un DNI con la letra mal bloquea el registro, y detectarlo en el momento cuesta diez líneas de código.

**Contrapartida asumida, y avisada:** cada campo obligatorio de más baja la conversión, y el DNI es de los que más fricción generan. Por eso queda **al final del embudo**, después de que la persona haya elegido día y hora, cuando ya ha invertido algo. Si al ver los datos se detecta mucho abandono en el paso 1, la salida es mover el DNI al último paso o pedirlo después por WhatsApp.

**Aviso de protección de datos.** El DNI es dato personal. Hay que comprobar que la política de privacidad recoge su tratamiento y su finalidad (inscripción registral), y **validarlo también en el servidor**: lo del navegador se salta cualquiera.

---

## 2026-09-28 · D13 · El aviso automático por WhatsApp se separa en dos cosas

**Decisión.** Registrar la fecha de la cita se hace **ya** (la web manda `fecha_visita` y `hora_visita` a la aplicación). El **aviso automático por WhatsApp** se aparca como decisión aparte, y se recomienda empezar por aviso por email más un enlace `wa.me` de un clic dentro de la aplicación.

**Motivo.** Un enlace `wa.me` no manda nada: abre WhatsApp para que alguien pulse enviar. Para que salga solo hace falta la WhatsApp Business Platform (Cloud API), que exige cuenta de Meta verificada, plantillas aprobadas, pago por mensaje y —lo importante— **un número dedicado: al darlo de alta en la API deja de funcionar en la app normal**. El 667 45 15 38 aparece en las 156 páginas y es el que usan los clientes: meterlo en la API sería perder el WhatsApp del móvil.

Además, nada de esto puede vivir en esta web: es HTML estático, el token quedaría público. Va en la aplicación.

**Alternativa recomendada.** Email automático (la aplicación ya manda correo) + botón en la aplicación que abra WhatsApp con el texto escrito. Un clic, coste cero, cubre casi todo el valor. La Cloud API cuando el volumen lo justifique.

**Cómo se revisará.** Si el envío manual se convierte en un estorbo diario, se pasa a la Cloud API con un número nuevo. Detalles en `integracion-app.md`.

---

## 2026-09-28 · D14 · La documentación interna deja de ser pública

**Decisión.** `_redirects` manda `/docs/*`, `/CLAUDE.md`, `/AGENTS.md` y `/README.md` a la portada. El material histórico (32 `.md` y ~30 scripts de un solo uso que estaban en la raíz) se mueve a `docs/historico/`.

**Motivo.** Cloudflare Pages sirve **todo** lo que hay en el repositorio. Comprobado: `https://www.certialmeria.es/docs/marketing/negocio.md` devolvía 200 y se leía entera — la auditoría del negocio, el precio por confirmar, las preguntas pendientes y la estrategia de los dos dominios. También `CLAUDE.md`, `ANALISIS_POSICIONAMIENTO_SEO.md` y hasta los `.py`. **No había ninguna credencial** (lo único que parecía un token era un `TU_TOKEN_AQUI` de ejemplo), así que no es un incidente de seguridad, pero no tiene por qué leerlo la competencia.

**Alternativa descartada.** *Bloquearlo solo en robots.txt.* No sirve: robots pide que no se indexe, no impide entrar. Quien tenga la URL la lee igual.

**Lo que sería más robusto.** Configurar en el panel de Cloudflare Pages un directorio de salida que excluya `docs/`. Es un ajuste del panel, no del repositorio, así que queda para el propietario. Mientras, la redirección cumple.

**Cómo se revisará.** Tras el despliegue, comprobar que `/docs/marketing/negocio.md` devuelve 301. Y **al añadir documentación nueva fuera de `docs/`, añadirle su regla**.

---

## 2026-09-28 · D15 · El hero se sirve en WebP, no en AVIF

**Decisión.** El hero pasa de PNG de 1,6 MB a **WebP de 25 KB** (98,5 % menos). Se genera también AVIF (16 KB) y un JPEG de respaldo con `node optimizar-hero.js`, pero **lo que se sirve es el WebP**.

**Motivo.** El hero es lo que marca el LCP en móvil, que es el dispositivo prioritario, y encima llegaba **sin caché** porque las reglas de `_headers` solo cubrían `/images/*` y las imágenes estaban en la raíz. Moviéndolas a `/images/` heredan la caché de un año ya configurada.

Sobre el formato: el AVIF ahorra 9 KB más, pero al ser un fondo CSS haría falta `image-set()` con negociación de tipo, y un `preload` que acierte con el formato sin descargar los dos. Nueve kilobytes no pagan esa complejidad ni el riesgo de doble descarga. El WebP lo entiende todo lo que importa.

**Cómo se revisará.** Medir el LCP móvil en PageSpeed Insights después del despliegue y anotar el antes y el después.

---

## 2026-09-28 · D16 · `/contacto/` vuelve a existir

**Decisión.** Se quita `/contacto/ / 301` de `_redirects`. La página se queda, con un `<h1>` propio.

**Motivo.** La página ya tenía contenido útil —teléfono, WhatsApp, email, garantía profesional, información práctica, el formulario compartido y los enlaces por municipio— y canonical correcto. Las 157 páginas la enlazan desde el menú y el pie, y estaba en el sitemap. Mandar al visitante de vuelta a la portada justo cuando busca cómo contactar es una fuga en el momento de más intención de compra, y parece una web rota.

**Alternativa descartada.** *Apuntar los 157 enlaces al ancla de la portada.* Más trabajo y peor resultado: una página de contacto propia capta búsquedas de marca y sirve de destino en Ads y en la ficha de Google.

---

## 2026-09-28 · D17 · El formulario avisa, no bloquea

**Decisión.** Tres cambios en la validación del asistente, después de que el propietario se quedara atascado en su propio formulario:

1. La **referencia catastral pasa a opcional**. Él la pide para la visita, y puede sacarla del Catastro con la dirección.
2. Si la **letra del DNI** no cuadra, se avisa en naranja pero **se deja continuar**.
3. Los mensajes van **por campo**, debajo del campo, y la página lleva al primero que falla. Se elimina el `alert()` genérico.

**Motivo.** Yo había puesto el DNI y la referencia catastral como obligatorios y validaba la letra del DNI bloqueando. El resultado: un aviso que decía «completa todos los campos obligatorios correctamente» **sin decir cuál**, así que era imposible saber qué corregir y el formulario parecía roto. El propietario lo sufrió en primera persona.

Encima el validador rechazaba formatos legítimos: el DNI sin el cero de delante (`1234567A`) y con puntos (`12.345.678-Z`).

El criterio de fondo es el que ya estaba escrito en `js/lead-form.js`: **vale más un cliente con un dato por confirmar que un formulario que no se deja enviar**. Un DNI con una errata lo corrige el técnico en la visita; un cliente que se va no vuelve.

**Alternativa descartada.** *Mantener la validación estricta y mejorar solo el mensaje.* Habría arreglado la confusión, pero seguiría bloqueando a quien escribe el DNI de una forma que la ley admite y mi código no.

**Cómo se revisará.** Cuando haya datos de GA4, comparar cuántos empiezan el formulario (`formulario_inicio`) con cuántos lo terminan (`generate_lead`). Si el abandono se concentra en el paso 1, el siguiente candidato a mover es el DNI, al último paso.

---

## 2026-10-15 · D19 · Certificados: «más de 3.000» en todos los canales

**Decisión.** La web pasa de «2.800» a «**más de 3.000**» (o «+3.000» donde hay poco sitio) en los 424 sitios donde aparecía, en 158 páginas. Lo mismo deben decir Google Ads, la ficha de Google y el reel.

**Motivo.** El propietario confirma el 15-10-2026 que lleva **3.042** certificados. Se redondea hacia abajo para que la cifra siga siendo cierta aunque se revise contra el registro de la Junta.

**Lo que NO se ha tocado.** `pruebas index/` (copias de prueba, ver trampa 4 de CLAUDE.md); las cifras por municipio («más de 800 / 450+ en Almería capital», «350 / 120 en Roquetas», etc.), que no son el total y quedan pendientes de revisar con el propietario; habitantes, precios y «2.800 horas de sol». Las «1.200 viviendas certificadas» de `/certificado-vivienda/` sí se cambian: eran otra cifra total.

**Cómo se revisará.** `grep -rn "2\.800" --include="*.html" . | grep -v "pruebas index\|horas de sol"` debe devolver 0.

---

## 2026-10-15 · D20 · Píxel de Meta, solo con la casilla de publicidad

**Decisión.** Para la campaña de Meta Ads con objetivo WhatsApp (semana del 26-10) se añade el píxel de Meta en `/js/consentimiento.js`, dentro de la **misma casilla de «publicidad»** que Google Ads. Eventos: `PageView`; `Contact` al pulsar teléfono o WhatsApp (`/js/medicion.js`); `Lead` al enviar el formulario (`/js/lead-form.js` y `mostrarGracias()` de la portada). La CSP de `_headers` añade `connect.facebook.net` (script-src y connect-src) y `www.facebook.com` (connect-src y frame-src); img-src ya admite `https:`. El píxel es el conjunto de datos «7890» (1318327565369417) de la cuenta publicitaria 183245941727444, que tiene el pago y desde la que sale la campaña.

**Motivo.** Sin píxel, Meta no sabe qué anuncios traen contactos y no puede optimizar. Sin consentimiento no se descarga nada de Meta (comprobado en local). La versión del aviso pasa a `v:3`: quien aceptó la publicidad cuando solo era Google vuelve a ver el aviso y Meta no se carga hasta que conteste. La política de cookies lista `_fbp` y `_fbc`.

**Alternativas descartadas.** Una casilla aparte para Meta: un aviso más largo para la misma finalidad. La imagen `<noscript>` del código oficial: se cargaría sin preguntar. Cargar fbevents.js siempre con `consent revoke`: ya es una petición a Meta sin consentimiento.

**Cómo se revisará.** Mientras `META_PIXEL_ID` esté vacío no se carga nada. Con el ID puesto y publicado: Administrador de eventos → Probar eventos, y en la web sin aceptar cookies la pestaña Red no debe mostrar `facebook`.

---

## 2026-11-11 · D21 · Modo de consentimiento avanzado de Google

**Decisión.** La etiqueta de Google (GA4 y Ads) se carga siempre, con todo denegado hasta que el visitante acepta. Se activan `ads_data_redaction` y `url_passthrough`. Meta sigue igual: solo con la casilla de publicidad.
**Motivo.** En el modo básico, en 30 días Ads contó 70 clics y GA4 solo 22 visitas de pago, y ninguna conversión llegó a Ads (11-11). Sin datos, Ads no puede aprender qué anuncios traen contactos. Raúl lo pide «para tener los mejores datos». Cambia la decisión del 28-09.
**Alternativas descartadas.** Seguir en básico (0 conversiones medibles). Tag Manager (no cambia nada: el freno es el consentimiento).
**Cómo se revisará.** El 18-11 y el 25-11: en Ads, que «Certialmeria (web) clic_whatsapp», «clic_telefono» y el formulario sumen conversiones (también las modelizadas). En GA4, que las sesiones de pago se acerquen a los clics de Ads.

---

## 2026-11-13 · D22 · Datos que leen las IA: schema, COAT, multas y llms.txt

**Decisión.** Con los datos que confirma el propietario el 13-11-2026:
- Zona: **toda la provincia de Almería** (103 municipios). El schema añade `AdministrativeArea` «Provincia de Almería».
- Experiencia: **23 años** (colegiado desde 2003). La tasa y el registro en la Junta van incluidos en los 75 € + IVA.
- `priceRange` pasa de «75€-150€» a «75 € + IVA (90,75 €)». Horario del schema igual que la ficha: L-V 9:00-20:00, S 9:00-14:00.
- El Colegio se escribe **«COAT Almería»** (`alternateName` «COAAT Almería» en el schema, `url` coaat-al.es). La URL `/arquitecto-tecnico-coaat-1440/` no cambia.
- La persona del schema lleva `@id`, colegiado 1.440 como `identifier`, `memberOf` el Colegio, la credencial del **registro de técnicos del MITECO** y `knowsAbout`. `sameAs`: Instagram @certialmeria.es (Facebook sin comprobar, no se pone).
- La portada **ya no da multas** (300-600 / 601-1.000 / hasta 6.000 €) ni el dato de «1 de cada 15 anuncios», sin norma comprobada. Un solo `FAQPage` en la portada.
- Nuevo `/llms.txt`, pie con enlaces a `/profesionales/`, al colegiado, a Revisa360 y a aparejadoralmeria.com, y bloque «Lo que no hago desde esta web» en `/arquitecto-tecnico-coaat-1440/`.
- `/certificado-energetico/` deja de decir «Online · Entrega 48h Toda España».
- `/guia-tecnica-certificacion-almeria/` sale del sitemap (tiene `noindex`).

**Motivo.** Auditoría SEO/AEO del 13-11 (`12-INFORMES/2026-11-13_CERTIALMERIA_seo-aeo.md` de la agencia): las IA copian de la web cifras viejas, la zona y las multas.

**Lo que NO se ha tocado.** Las multas de los artículos del blog (`/blog/multas-certificado-energetico-*` y otros), que se revisan aparte con la norma. La opinión de `/vs-tinsa/` que dice «Raúl lleva 20 años en Almería»: es texto de un cliente.

**Cómo se revisará.** El 2026-12-10, repetir las preguntas a las IA y ver si siguen diciendo 2.300/2.800 o dando multas.

---

## 2026-11-17 · D23 · La web antigua redirige a certialmeria.es (sustituye a D8)

**Decisión.** `certificadoenergeticoalmeria.com` redirige con 301, página a página, a `www.certialmeria.es`. Reglas en el `.htaccess` de la web antigua (hosting de Webempresa, carpeta `public_html/certificadoenergeticoalmeria.com`), entre `# BEGIN 301 certialmeria` y `# END 301 certialmeria`. Quedan fuera `wp-admin`, `wp-login.php`, `.well-known` y el archivo de verificación de Search Console. Copia del `.htaccess` anterior en el mismo sitio (` copy 1.htaccess`).

**Motivo.** Estudio del 17-11 (`12-INFORMES/2026-11-17_CERTIALMERIA_estudio-web-seo-ia-diseno.md` de la agencia): la web antigua era la nº 2 en Google y la nº 1 en Bing para la búsqueda principal, por delante de esta, y las IA la presentaban como otra empresa. Las campañas de Ads ya apuntan a certialmeria.es.

**Alternativas descartadas.** Dejarla y corregir sus datos: seguía repartiendo los clics entre dos webs.

**Cómo se revisará.** Search Console de las dos propiedades durante 1-3 meses: los clics de la antigua deben pasar a esta. Mantener el dominio antiguo renovado (vence el 07-12-2026, con renovación automática).

---

## 2026-11-17 · D24 · Tanda 1 del estudio web: página del IRPF, bloques repetidos y móvil

**Decisión.**
- Nueva página `/certificado-energetico-deduccion-irpf/` (previo y final), con `Service`, `FAQPage` y fuentes oficiales; enlazada desde el pie de todas las páginas, `/profesionales/`, las dos guías de ayudas, `llms.txt` y el sitemap.
- Se quita el bloque de texto que estaba repetido 2-4 veces en 25 páginas de municipio.
- Rioja, Turre y Los Gallardos: fuera la comarca y la altitud equivocadas y las cifras de «he certificado N+ viviendas» sin dato.
- Blog: bloque «Guías relacionadas» en 30 artículos y arreglado el enlace roto a `/blog/certificado-energetico/`.
- Portada en móvil: título, precio y botón de WhatsApp en la primera pantalla, sin animación de entrada. Contadores de la cabecera fijos. Aviso de cookies más bajo en móvil (`consentimiento.js?v=4`). Reseñas: 37.
- `lastmod` real en el sitemap, pie con la fecha actual y títulos sin «2025».

**Motivo.** Search Console: 67 páginas indexadas y 97 descartadas; la pregunta del previo y final no tenía página y el plazo de vivienda cierra el 31-12-2026.

**Lo que NO se ha tocado.** Fusiones y redirecciones de páginas que se pisan, el resto de datos de municipios (zonas climáticas y altitudes por validar con Raúl), las multas del blog, el formulario (D12 y D17 siguen) y la foto de portada.

**Cómo se revisará.** Páginas indexadas y posición de la portada el 2026-12-10.

---

## 2026-11-17 · D25 · Tanda 2 (primera parte): tres fusiones de artículos y portada en móvil

**Decisión.**
- Tres artículos cortos pasan a redirigir con 301 (`_redirects`) al artículo completo del mismo tema, y salen del sitemap, del índice del blog y de los bloques «Guías relacionadas»:
  - `/blog/renovar-certificado-energetico-cuando/` → `/blog/cuando-caduca-certificado-energetico/`
  - `/blog/multas-certificado-energetico-andalucia/` → `/blog/multas-certificado-energetico-2025/`
  - `/blog/certificado-energetico-nuevas-ayudas/` → `/blog/subvenciones-mejoras-energeticas-andalucia/`
- Portada: `html{overflow-x:clip}` para que el menú móvil oculto no ensanche la página (medía 402 px en una pantalla de 375).

**Motivo.** Regla D4 cumplida con datos de Search Console de 3 meses (16-08 → 15-11): caducidad 3.744 impresiones y 8 clics (posición 10,2) frente a renovar 1.755 y 2 (11,4), con 231 palabras; multas 2025 38 impresiones (posición 11,3) frente a multas Andalucía 38 (22,5), con 158 palabras; subvenciones 3.056 impresiones y 29 clics frente a nuevas ayudas 33 y 0. Los tres que se quedan cubren ya el contenido; los que se van llevaban además datos sin verificar («calificación G: 5 años», «Decreto 2/2023», el caso práctico y el «pack 150 €»), que no se han trasladado.

**Lo que NO se ha tocado.** Las páginas de precio (`/certificado-energetico-barato/`, `/certificado-energetico-75-euros/`, la calculadora y los dos artículos de precio), rápido y 24 horas, y las comparativas con Certicalia y Tinsa: esperan decisión de Raúl (páginas de destino de anuncios, tasa, y testimonios y afirmaciones sobre competidores sin verificar). Municipios y comarcas, tampoco.

**Cómo se revisará.** Impresiones y posición de los tres artículos que se quedan el 2026-12-10.

---

## 2026-11-17 · D26 · Altitud y zona climática de los 103 municipios, corregidas

**Decisión.**
- La altitud y la zona climática de cada página de `municipios/` pasan a ser las de la tabla que validó Raúl el 2026-11-17 (informe `2026-11-17_CERTIALMERIA_tabla-altitud-zona-municipios.md` de la agencia). 96 páginas cambian.
- Tramos del Anejo B del CTE DB-HE para Almería: A4 hasta 100 m, B4 de 101 a 250, B3 de 251 a 400, C3 de 401 a 800, D3 desde 801.
- En las 51 páginas de plantilla, la frase de la zona deja de hablar de «calefacción prioritaria por la altitud» y explica qué significan la letra y el número. En las 31 con texto propio se ha corregido a mano: distintivos, tarjetas por núcleo (Pulpí, Mojácar, Vera, El Ejido) y los municipios que están junto a un cambio de tramo lo dicen.
- Fuera las frases «He certificado N+ viviendas» (sin dato) y los dos bloques de Ohanes que estaban pegados en la página de Cuevas del Almanzora. En el texto de `municipios/sonontin/` se escribe Somontín; la URL no se toca (D4).

**Motivo.** 39 de 103 páginas daban una zona distinta de la que sale por su altitud y 31 más, una altitud desviada más de 50 m. Regla 1: lo que no está verificado no se publica.

**Lo que NO se ha tocado.** Los distintivos «N+ certificados» de las páginas grandes y otras cifras sin dato, la comarca y la población de cada página, las temperaturas y tipologías descritas, y la estructura de municipios y comarcas (espera decisión de Raúl). Las altitudes son de Wikidata, sin contrastar con el Nomenclátor del IGN; la zona de una vivienda concreta se fija por la altitud de su emplazamiento.

**Cómo se revisará.** Al reordenar municipios y comarcas, cada página nueva sale de la tabla validada.

---

## 2026-11-17 · D27 · Municipios en comarcas, formulario más sencillo, fusiones y cifras fuera

**Decisión (Raúl: «reagrupa si lo ves conveniente», «formulario más sencillo, yo pido después más datos», «busca los datos en la app»).**
- **Municipios:** se quedan con página propia 19 (Almería, Roquetas de Mar, El Ejido, Vícar, Adra, Berja, Níjar, Huércal de Almería, Pechina, Viator, Vera, Mojácar, Carboneras, Turre, Pulpí, Cuevas del Almanzora, Huércal-Overa, Albox y Laujar de Andarax). Los otros 84 redirigen con 301 a una de las 7 páginas nuevas de comarca (`/comarcas/…/`), que llevan la tabla validada de altitud y zona (D26) de todos sus municipios. Comarcas según Wikidata (Balanegra, sin dato, al Poniente). `/municipios/` se rehace: municipios con página propia y todos los municipios por comarca.
- **Formulario de la portada:** 3 pasos (Datos, Inmueble, Visita). Fuera apellidos, DNI, código postal, referencia catastral y año; metros opcional. Se mantienen nombre, teléfono, email, municipio, dirección y tipo, porque `cee.certialmeria.es/api/reservas` exige nombre, teléfono, email, dirección y municipio (`lib/reservas.ts` de la app). El DNI y la referencia catastral los pide Raúl después. Deja sin efecto D12 y D17 en el primer contacto.
- **Fusiones con 301:** `/certificado-energetico-rapido/` → `/certificado-energetico-24-horas/` y `/blog/mejores-precios-certificado-energetico/` → `/blog/precio-certificado-energetico-2025/`.
- **Cifras sin dato:** fuera los «N+ certificados», «más de N viviendas», «más de N clientes satisfechos» y «45+ VFT» de las páginas de municipio. La app solo guarda expedientes desde el 2026-02-08 (409) y no puede respaldarlas.

**Motivo.** Search Console (16-08 → 15-11): 66 de las 103 páginas de municipio no tuvieron ninguna impresión; las 19 que se quedan concentran casi todo el tráfico y los expedientes de la app. Ads (30 días) aterriza en la portada, `/certificado-energetico-75-euros/`, la calculadora, `/certificado-energetico-24-horas/`, `/contacto/`, `/certificado-vivienda/`, `/profesionales/` y las páginas de Almería y Roquetas; la campaña del Levante (en pausa), en `/municipios/vera/`: ninguna se redirige. `/certificado-energetico-rapido/` estaba en la posición 66 con 1 clic en 3 meses. `/certificado-energetico-barato/` se queda (156 enlaces internos y 9 clics orgánicos).

**Lo que NO se ha tocado.** Las comparativas con Certicalia y Tinsa (Raúl: «déjalo»), la foto de portada (no hay foto de una visita), el formulario compartido de las demás páginas (`lead-form.js`, ya era corto) y la app.

**Cómo se revisará.** Páginas indexadas, impresiones de las comarcas y solicitudes del formulario el 2026-12-10.

---

## 2026-11-26 · D28 · La reserva de la portada ya cuenta como conversión, y se mide cada paso

**Decisión (Raúl: «tiene que ser la mejor configuración para análisis», «que lleguen a la app con todos los datos del formulario»).**
- `mostrarGracias()` de la portada manda `generate_lead` (etiqueta `reserva_app` o `reserva_solo_correo`) y la conversión de Google Ads «CA - Formulario enviado», igual que `/js/lead-form.js`. Solo mandaba el `Lead` de Meta.
- `/js/medicion.js` (`?v=3` en la portada) añade `formulario_paso` con `paso: 2` o `3` la primera vez que se llega a cada paso del asistente.
- La reserva lleva a la aplicación, al final de las observaciones, la línea «Origen web: …» con la página y el `gclid`/UTM. Antes el origen solo viajaba con el interesado del paso 1 y en el correo de respaldo.
- El formulario **no se acorta**: se simplificó el 17-11 (D27) y lo que queda es lo que exige `/api/reservas`.

**Motivo.** Revisión de la campaña de Ads del 26-11 (30 días): 232,65 €, 163 clics y 5 conversiones, las 5 clics de WhatsApp; formulario, 0. Los grupos «3 Genérico» y «9 Amplia» aterrizan en la portada y suman el 80 % del gasto (185,64 €), y la portada no avisaba a Google al reservar. Comprobado en el navegador: `clic_telefono` y `clic_whatsapp` sí salen hacia GA4 y Ads. Sin `generate_lead` en la portada tampoco se podía hacer la comparación con `formulario_inicio` que pedía D27.

**Alternativas descartadas.** *Acortar ya el formulario:* sin datos de en qué paso se abandona sería cambiar a ciegas, y los campos obligatorios los fija la aplicación. *Destacar más el botón de aceptar cookies:* ya es el destacado; ir más lejos choca con el criterio de la AEPD de que rechazar sea igual de fácil. *Mandar `pagina` como campo propio a `/api/reservas`:* la aplicación descarta las claves que no conoce; dentro de las observaciones entra hoy sin tocarla.

**Pendiente, fuera de este repositorio.** En Google Ads, `clic_whatsapp` y `clic_telefono` figuran como conversión **principal**, en contra de D3. Con la reserva ya medida, toca decidir si vuelven a secundarias.

**Cómo se revisará.** El 2026-12-10, junto con D27: en GA4, `formulario_inicio` → `formulario_paso` 2 → 3 → `generate_lead` en la portada; en Ads, que «CA - Formulario enviado» y «generate_lead» sumen. Si el abandono se concentra en un paso, ese es el que se acorta.

---

## 2026-11-28 · D29 · La portada deja un contacto, no una reserva

**Decisión (Raúl: «deja en interesados como ahora, pero con los datos para poder contactar y también para pasarlos a expedientes con un botón»).**
- El asistente de 3 pasos de la portada pasa a un formulario de **una pantalla**: nombre, teléfono, municipio y tipo de inmueble, más la casilla de privacidad. Fuera email, dirección, metros, observaciones, «cómo nos has conocido», día y hora de visita y la aceptación del encargo.
- Ya no llama a `/api/reservas`, que creaba el expediente, la carpeta de Drive y la visita en la agenda. Manda a `/api/interesados` con `origen: 'asistente'`, igual que `lead-form.js`, y la copia por Web3Forms. En la aplicación queda en Interesados, «Por llamar»: Raúl llama, pide lo que falta y lo pasa a expediente con el botón de esa pantalla.
- Pantalla de gracias: «Te llamo yo el mismo día», botón de WhatsApp y, opcional, qué tarde viene mejor (martes o jueves) y un comentario. Ese segundo envío lleva el mismo teléfono y la aplicación lo junta con el primero.
- El JS sale de `index.html` a `/js/portada-form.js`. Ya no se carga `/js/reserva-visita.js`.
- `lead-form.js` pierde el enlace «Reserva la visita ahora» (`?v=8` en las 76 páginas que lo cargan).
- Deja sin efecto D11 (el formulario vende la reserva del hueco) y lo que quedaba de D12 y D17. Los metros no se piden: el precio es fijo y la superficie sale del Catastro o de la visita.

**Motivo.** Raúl no quiere que nada entre en producción hasta haber hablado con el cliente: una reserva de la web gastaba código de expediente, carpeta y hueco de agenda antes de la primera llamada. En un servicio de 90,75 € lo que vende es que llame él el mismo día, y cada campo de más son contactos que se pierden en el móvil. Ads, 30 días hasta el 26-11 (D28): 163 clics y 5 conversiones, las 5 por WhatsApp.

**Alternativas descartadas.** *Mantener la reserva de día y hora como opción:* obliga a seguir creando el expediente o a guardar un hueco sin confirmar; se queda como preferencia después de enviar. *Pedir los metros por tramos en el primer paso:* ni cambian el precio ni filtran. *Guardar el teléfono antes de pulsar el botón (el rescate de abandonos de antes):* con una sola pantalla no hay paso intermedio en el que avisarlo.

**Lo que se pierde.** El hueco de visita ya no queda cogido desde la web ni sale el aviso `visita_programada`. La aceptación del encargo y del precio ya no se firma en la web; **queda por decidir cómo se recoge al dar de alta el expediente**. La comparación por pasos prevista para el 2026-12-10 (D27 y D28) ya no aplica: no hay pasos y `formulario_paso` deja de enviarse.

**Pendiente.** Raúl prueba el envío real en su navegador antes de publicar: Turnstile y Web3Forms no se pueden probar desde un servidor. El texto «Te llamo yo el mismo día» sale del dato de `negocio.md` de la agencia («siempre llama él al cliente el mismo día»); si de noche o en festivo no es así, se matiza.

**Cómo se revisará.** El 2026-12-28: en GA4, `formulario_inicio` → `generate_lead` (etiqueta `contacto_app`) en la portada; en la aplicación, cuántos interesados de origen «asistente» acaban convertidos y cuántos descartados.

---

## 2026-11-29 · D30 · La portada pasa a la estética B «Etiqueta», con la foto de Raúl

**Decisión (Raúl: «publica»).**
- Solo la portada (`index.html`) cambia de aspecto: hoja nueva `css/estetica-b.css` (todo bajo `body.eb`), tipografías Archivo e IBM Plex Mono de Google Fonts, fondo claro, precio arriba y la escala A–G con los colores del anillo del logo como seña propia. El resto de páginas sigue igual.
- En móvil (hasta 900 px), arriba, a todo el ancho, va la foto de Raúl delante de una casa blanca, con la escala A–G encima. En escritorio, la ficha «El técnico que firma» lleva la misma foto. Las miniaturas redondas de la cita y de «Te llamo yo» también.
- La foto parte de su foto real (cabeza sin generar) y está retocada y ampliada con IA; sin aviso de IA, por decisión de Raúl («soy yo el de la foto»). Detalle en la agencia, `13-PRODUCCION-UGC-IA/clon-raul/FICHA_FOTOS.md`.
- Contenido: «22 años» pasa a 23 (dato de `negocio.md`); fuera el distintivo «Servicio Oficial Certificado», la franja de confianza bajo la portada y el enlace «Inicio» del menú de escritorio (sigue en el móvil).
- El formulario `#wizard-form` y los 13 `<script>` quedan idénticos a D29; solo cambia su aspecto por CSS. `title`, meta, canonical y JSON-LD, iguales; un solo `h1` con el mismo texto.
- Los bocetos de las tres direcciones (`pruebas-estetica/`) no se publican; siguen en la rama `estetica/prueba-2026-11-28`.
- **Ajuste del mismo día (Raúl: «pensaba que la imagen no estaba encuadrada, sino que se difuminaba»):** ninguna foto lleva marco; se difuminan en el papel con `mask-image`. En escritorio la ficha pierde borde y cabecera y usa la misma foto que el móvil. En «Tu certificado, en manos del mejor profesional» entra su foto con brazos cruzados y camisa blanca, a petición suya.

**Motivo.** Raúl pidió el estilo de Aparejador Almería adaptado a CertiAlmería. De tres direcciones (A «Gemela», B «Etiqueta», C «Cercana») eligió la B, pero la veía impersonal; por eso lleva su foto y texto en primera persona («Soy Raúl Cañadas. Yo mismo hago la visita…»). Copiar Aparejador tal cual confundía las dos marcas y daba tono caro a un servicio de 90,75 €.

**Alternativas descartadas.** *A «Gemela»:* demasiado igual a Aparejador. *C «Cercana»:* menos clara para un precio cerrado. *La foto de stock de antes:* no era Raúl y al lado pone «Soy Raúl Cañadas». *Fotos generadas enteras con IA:* cambiaban la cara; por eso se pegó su cabeza real.

**Pendiente.** Alojar las tipografías en la propia web (hoy salen de Google Fonts, que la CSP ya permite). Medir con Lighthouse. Llevar la estética al resto de páginas es otro trabajo (cada página lleva sus estilos y `lead-form.js` pinta su formulario).

**Cómo se revisará.** El 2026-12-29: en GA4, tasa de `generate_lead` y clics a WhatsApp de la portada, frente a los 30 días anteriores (D28 y D29).

---

## 2026-12-05 · D31 · Toda la web con la estética «Etiqueta» y la letra de las webs hermanas

**Decisión (Raúl: «La 2 pero la tipografía de la 1», y «Sí» para llevarla a todas las páginas).**
- La portada sigue con la estética B «Etiqueta» de D30 (papel claro, su foto, escala A–G). Solo cambia la letra: **Sofia Sans** en el texto y **Sofia Sans Extra Condensed 800** en titulares y cifras, la de Aparejador Almería, Licencias Almería, Perito Edificación y Revisa360. Fuera Archivo e IBM Plex Mono.
- Las letras se alojan en la propia web (`/fonts/`, licencia OFL en `fonts/sofiasans-OFL.txt`): la portada ya no pide nada a Google Fonts. Era un pendiente de D30.
- Las 76 páginas interiores pasan a la estética Etiqueta con una sola hoja nueva, `css/etiqueta-interior.css`, que manda sobre Tailwind solo si `<html>` lleva la clase `etq`: papel claro, tinta, esquinas de 3 px, sin sombras, escala A–G bajo la cabecera, portada de cada página a la izquierda y bloques oscuros en tinta (también los verdes en línea de Profesionales e IRPF). Si la hoja no carga, la página queda como antes.
- No cambia ningún texto, formulario, `<script>`, title, meta, canonical ni JSON-LD. Cada página solo gana la clase en `<html>` y una línea `<link>`.
- `404.html` no se toca (lleva sus propios estilos y no cierra `</head>`).

**Motivo.** Raúl quiere que sus webs se vean de la misma familia. De la previa (opción 1 «Familia», oscura como las hermanas, y opción 2 «Etiqueta») eligió la 2 con la letra de la 1: la oscura le parecía demasiado oscura y sigue sin querer copiar Aparejador (D30).

**Alternativas descartadas.** *Opción 1 «Familia»* (portada oscura, verde de la A, logo en blanco): demasiado oscura; variantes sin su foto (clara con la escala grande, vídeo de fachada hecho con IA), probadas y no elegidas. Bocetos y capturas en la agencia: `12-INFORMES/2026-12-05_CERTIALMERIA_muestra-estilo/`.

**Pendiente.** Las interiores siguen cargando Montserrat de Google Fonts aunque ya no se usa: quitar esas líneas en una edición aparte. Textos que chocan con la regla 2 («TODO incluido sin extras» en `/certificado-energetico/`), sin tocar aquí.

**Cómo se revisará.** Junto a D30, el 2026-12-29: tasa de `generate_lead` y clics a WhatsApp de toda la web frente a los 30 días anteriores. Ojo: la portada cambió el 29-11 y otra vez hoy (solo la letra).

---

## Plantilla para las próximas entradas

    ## AAAA-MM-DD · Dn · Título breve

    **Decisión.** Qué se hace.
    **Motivo.** Por qué, con el dato que lo respalda.
    **Alternativas descartadas.** Qué más se consideró y por qué no.
    **Cómo se revisará.** Qué métrica o fecha dirá si fue acertada.

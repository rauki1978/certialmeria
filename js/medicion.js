/*
 * CertiAlmería - Medición de contactos (GA4).
 *
 * Un solo archivo para las 157 páginas. Registra la INTENCIÓN de contacto:
 *   clic_telefono      → clic en cualquier enlace tel:
 *   clic_whatsapp      → clic en cualquier enlace a wa.me / api.whatsapp.com
 *   formulario_inicio  → primer campo del formulario que recibe el foco
 *   formulario_paso    → portada: llega al paso 2 o 3 del asistente (paso: n)
 * El envío real lo registran lead-form.js y mostrarGracias() de la portada
 * como generate_lead. Con los tres se ve en qué paso se abandona.
 *
 * Meta: los clics en teléfono y WhatsApp van también al píxel como «Contact»
 * (el formulario enviado va como «Lead» desde lead-form.js). window.fbq solo
 * existe si el visitante aceptó la publicidad (ver consentimiento.js).
 *
 * Un clic NO es una consulta ni una venta (ver medicion.md): en Google Ads
 * estos eventos van como conversión secundaria, nunca como principal.
 *
 * Desde el 2026-11-11 (D21) gtag se carga siempre, en modo de consentimiento
 * avanzado: sin aceptar las cookies estos eventos salen como avisos anónimos
 * y Google solo los modeliza (ver consentimiento.js).
 *
 * El origen de la visita (ficha de Google, búsqueda, anuncio...) lo pone GA4
 * solo; para distinguir la ficha, su enlace a la web lleva utm_source=gmb.
 *
 * Referencia del canal (2026-12-04): para saber de dónde viene cada cliente
 * aunque rechace las cookies, el mensaje de WhatsApp acaba en «(Ref. X)» y el
 * formulario lleva canal=X. A = Google Ads, O = búsqueda normal, F = ficha de
 * Google. No se guarda nada en el navegador: al pasar de página, la letra va en
 * el enlace (#ref=X). Sin letra, no se sabe. La app las lee en lib/canal.ts.
 */
(function () {
  "use strict";

  if (window.__caeMedicion) return;
  window.__caeMedicion = true;

  var CANAL = (function () {
    var p;
    try { p = new URLSearchParams(location.search); } catch (e) { return ""; }
    if (p.get("gclid") || p.get("gbraid") || p.get("wbraid") || p.get("utm_medium") === "cpc") return "A";
    if (p.get("utm_source") === "gmb") return "F";
    var heredado = location.hash.match(/^#ref=([AOF])$/);
    if (heredado) return heredado[1];
    var viene = "";
    try { viene = new URL(document.referrer).hostname; } catch (e) { /* sin página anterior */ }
    return /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|ecosia\.org|search\.yahoo\.com|search\.brave\.com)$/.test(viene) ? "O" : "";
  })();
  window.caeCanal = CANAL;

  /** Pone «(Ref. X)» al final del mensaje de WhatsApp. */
  function marcarWhatsApp(a) {
    if (!CANAL || !/wa\.me\/34667451538/.test(a.href)) return;
    var u;
    try { u = new URL(a.href); } catch (e) { return; }
    var texto = u.searchParams.get("text") || "Hola, quiero información sobre el certificado energético.";
    if (/\(Ref\. [AOF]\)$/.test(texto)) return;
    a.href = u.origin + u.pathname + "?text=" + encodeURIComponent(texto + " (Ref. " + CANAL + ")");
  }

  /** Lleva la letra a la página siguiente de esta web. */
  function pasarCanal(a) {
    if (!CANAL || a.origin !== location.origin || a.hash || a.pathname === location.pathname) return;
    a.hash = "ref=" + CANAL;
  }

  function meta(evento) {
    if (typeof window.fbq === "function") window.fbq("track", evento);
  }

  function enviar(evento, datos) {
    if (typeof window.gtag !== "function") return;
    datos = datos || {};
    datos.pagina = location.pathname;
    window.gtag("event", evento, datos);
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (/^tel:/i.test(href)) {
      enviar("clic_telefono", { enlace: href.replace(/^tel:/i, "") });
      meta("Contact");
    } else if (/(wa\.me|api\.whatsapp\.com)/i.test(href)) {
      marcarWhatsApp(a);
      enviar("clic_whatsapp");
      meta("Contact");
    } else {
      pasarCanal(a);
    }
  }, true);

  var formularioIniciado = false;
  document.addEventListener("focusin", function (e) {
    if (formularioIniciado) return;
    var t = e.target;
    if (!t || !t.closest || !t.closest("form")) return;
    if (!/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    formularioIniciado = true;
    enviar("formulario_inicio");
  });

  // Asistente de la portada: avisa la primera vez que se llega a cada paso.
  // currentStep lo declara el script en línea de index.html; el onclick del
  // botón ya ha corrido cuando el clic llega aquí.
  var pasoMaximo = 1;
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest || !t.closest("#wizard-form")) return;
    var paso = 0;
    try { paso = typeof currentStep === "number" ? currentStep : 0; } catch (x) { paso = 0; }
    if (paso > pasoMaximo) {
      pasoMaximo = paso;
      enviar("formulario_paso", { paso: paso });
    }
  });
})();

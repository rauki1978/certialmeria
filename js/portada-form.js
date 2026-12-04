/**
 * portada-form.js — formulario de la portada (#wizard-form).
 *
 * Desde el 2026-11-28 (D29) la portada ya no reserva la visita ni crea el
 * expediente: deja un CONTACTO. Cuatro datos (nombre, teléfono, municipio y
 * tipo de inmueble) que entran en la aplicación como «interesado», igual que
 * el formulario de las demás páginas (/js/lead-form.js). Raúl llama, pide lo
 * que falta y lo pasa a expediente desde la aplicación.
 *
 * Dos destinos a la vez, como siempre: la aplicación y el correo de respaldo
 * (Web3Forms). Con que entre por uno, el cliente está atendido.
 *
 * Después de enviar se ofrece, sin obligar, decir qué tarde viene mejor y
 * dejar un comentario. Ese segundo envío lleva el mismo teléfono: la
 * aplicación lo junta con el primero (mismo teléfono, menos de 12 h, sin
 * atender) en vez de crear otro interesado.
 *
 * Va en archivo externo a propósito: los <script> en línea de index.html ya
 * rompieron la página dos veces al repetir un const de primer nivel.
 * Si se cambia este archivo hay que subir su ?v=N en index.html: /js/* se
 * sirve con caché de un mes.
 */
(function () {
  "use strict";

  var form = document.getElementById("wizard-form");
  if (!form) return;

  var API_INTERESADOS = "https://cee.certialmeria.es/api/interesados";
  var CORREO = "https://api.web3forms.com/submit";
  var CLAVE_CORREO = "a87c533f-7c8a-4c12-b190-6b68e0e40cec";
  var TURNSTILE_SITE_KEY = "0x4AAAAAAE9fVAgw3_uN5eLH";
  var WHATSAPP = "34667451538";

  var TIPOS = { piso: "un piso", casa: "una casa", local: "un local", oficina: "una oficina" };

  var testigo = "";
  var enviando = false;

  // --- Antispam (Cloudflare Turnstile) -------------------------------------
  // Si el reto no llega a resolverse, el contacto entra igual, sin verificar:
  // la aplicación lo guarda y el correo de respaldo avisa. Vale más un
  // contacto por comprobar que un formulario que no se deja enviar.
  if (TURNSTILE_SITE_KEY && document.getElementById("turnstile-hueco")) {
    window.alPintarTurnstile = function () {
      window.turnstile.render("#turnstile-hueco", {
        sitekey: TURNSTILE_SITE_KEY,
        language: "es",
        callback: function (token) { testigo = token; },
        "expired-callback": function () { testigo = ""; }
      });
    };
    var s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=alPintarTurnstile&render=explicit";
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }

  // --- Utilidades -----------------------------------------------------------
  function campo(id) { return document.getElementById(id); }
  function valor(id) { return ((campo(id) || {}).value || "").trim(); }

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // De dónde viene el contacto: la página más los parámetros del anuncio que
  // traiga la URL (gclid de Google Ads, UTM). Solo se lee la URL; no se guarda
  // nada en el navegador. Mismo criterio que origenUrl() de /js/lead-form.js.
  function origenUrl() {
    var trozos = window.caeCanal ? ["canal=" + window.caeCanal] : []; // medicion.js
    try {
      var p = new URLSearchParams(location.search);
      ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach(function (k) {
        var v = p.get(k);
        if (v) trozos.push(k + "=" + encodeURIComponent(v.slice(0, 120)));
      });
    } catch (e) { /* navegador antiguo: solo la página */ }
    return (location.pathname + (trozos.length ? "?" + trozos.join("&") : "")).slice(0, 300);
  }

  /** Aviso bajo el campo: dice cuál falla, en vez de un alert genérico. */
  function aviso(contenedor, texto) {
    if (!contenedor) return;
    var p = contenedor.querySelector(".aviso-campo");
    if (!texto) { if (p) p.remove(); return; }
    if (!p) {
      p = document.createElement("p");
      p.className = "aviso-campo";
      p.style.cssText = "font-size:0.78rem;color:#c62828;margin-top:6px;font-weight:600;";
      contenedor.appendChild(p);
    }
    p.textContent = texto;
  }

  function tipoElegido() {
    var r = form.querySelector('input[name="tipo-inmueble"]:checked');
    return r ? r.value : "";
  }

  function telefonoLimpio() {
    return valor("telefono").replace(/[\s.\-()]/g, "");
  }

  // --- Validación -----------------------------------------------------------
  function validar() {
    var primero = null;
    function comprobar(bien, elemento, contenedor, texto) {
      if (elemento && elemento.classList) elemento.classList.toggle("border-red-500", !bien);
      aviso(contenedor, bien ? null : texto);
      if (!bien && !primero) primero = elemento || contenedor;
    }

    var nombre = campo("nombre");
    comprobar(valor("nombre").length >= 2, nombre, nombre.parentElement, "Falta tu nombre.");

    var telefono = campo("telefono");
    comprobar(/^\+?[0-9]{9,15}$/.test(telefonoLimpio()), telefono, telefono.parentElement,
      "Revisa el teléfono: son 9 cifras.");

    var municipio = campo("municipio");
    comprobar(!!valor("municipio"), municipio, municipio.parentElement, "Elige tu municipio.");

    var grupoTipo = campo("grupo-tipo-inmueble");
    comprobar(!!tipoElegido(), null, grupoTipo, "Elige el tipo de inmueble.");

    var privacidad = campo("acepta-privacidad");
    comprobar(privacidad.checked, null, campo("grupo-privacidad"), "Marca la casilla para que pueda llamarte.");

    if (primero) {
      try {
        primero.scrollIntoView({ behavior: "smooth", block: "center" });
        if (primero.focus) primero.focus({ preventScroll: true });
      } catch (e) { /* si el navegador no lo soporta, da igual */ }
    }
    return !primero;
  }

  // Al corregir un campo, su aviso se quita solo.
  form.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.parentElement) return;
    if (t.classList) t.classList.remove("border-red-500");
    aviso(t.parentElement, null);
  });
  form.addEventListener("change", function (e) {
    var t = e.target;
    if (!t) return;
    if (t.name === "tipo-inmueble") aviso(campo("grupo-tipo-inmueble"), null);
    if (t.id === "acepta-privacidad") aviso(campo("grupo-privacidad"), null);
    if (t.id === "municipio") { t.classList.remove("border-red-500"); aviso(t.parentElement, null); }
  });

  // --- Envíos ---------------------------------------------------------------
  function aLaApp(datos) {
    return fetch(API_INTERESADOS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    })
      .then(function (r) { return r.json(); })
      .then(function (j) { return !!(j && j.ok); })
      .catch(function () { return false; });
  }

  function porCorreo(asunto, datos) {
    var fd = new FormData();
    fd.append("access_key", CLAVE_CORREO);
    fd.append("subject", asunto);
    fd.append("from_name", "CertiAlmería Web");
    Object.keys(datos).forEach(function (k) { fd.append(k, datos[k]); });
    // FormData y no JSON: así el navegador no hace la petición previa de CORS.
    return fetch(CORREO, { method: "POST", headers: { Accept: "application/json" }, body: fd })
      .then(function (r) { return r.json(); })
      .then(function (j) { return !!(j && j.success); })
      .catch(function () { return false; });
  }

  function avisarAGoogleYMeta(porLaApp) {
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        event_category: "embudo",
        event_label: porLaApp ? "contacto_app" : "contacto_solo_correo",
        pagina: location.pathname
      });
      // Conversión de Google Ads «CA - Formulario enviado». Solo llega si el
      // visitante aceptó la publicidad (lo decide /js/consentimiento.js).
      window.gtag("event", "conversion", { send_to: "AW-11552890951/F8jvCIz7ookdEMfA7IQr" });
    }
    // Meta: solicitud enviada = «Lead». fbq solo existe con la publicidad aceptada.
    if (typeof window.fbq === "function") window.fbq("track", "Lead");
  }

  // --- Pantalla de gracias --------------------------------------------------
  function mostrarGracias(c) {
    var nombre = c.nombre.split(/\s+/)[0];
    form.innerHTML =
      '<div style="text-align:center;padding:20px 4px 8px;">' +
        '<div style="width:56px;height:56px;margin:0 auto 16px;border-radius:50%;background:#e8f5e9;display:flex;align-items:center;justify-content:center;font-size:28px;color:#2e7d32;">✓</div>' +
        '<h3 style="font-size:1.4rem;font-weight:800;color:#111;margin-bottom:8px;">Recibido, ' + esc(nombre) + '</h3>' +
        '<p style="font-size:0.95rem;color:#555;line-height:1.6;">Te llamo yo el mismo día para cuadrar la visita. No tienes que pagar nada todavía.</p>' +
        // Es un botón y no un enlace a propósito: /js/medicion.js cuenta los
        // enlaces a wa.me como «clic_whatsapp», y esta persona ya está contada
        // como contacto. Con un enlace saldría dos veces en Google Ads.
        '<p style="margin:18px 0 0;"><button type="button" id="pf-whatsapp" style="display:inline-flex;align-items:center;gap:8px;background:#25d366;color:#fff;border:none;cursor:pointer;padding:14px 22px;border-radius:10px;font-weight:700;font-size:0.95rem;font-family:inherit;">Escribirme ya por WhatsApp</button></p>' +
      '</div>' +
      '<div id="pf-extra" style="margin-top:22px;padding:22px 24px;background:#f0f7f1;border:1px solid #d7e8d9;border-radius:14px;">' +
        '<p style="font-size:1rem;font-weight:800;color:#111;margin-bottom:4px;">¿Me adelantas algo? <span style="font-weight:500;color:#6b8a6f;font-size:0.85rem;">(opcional)</span></p>' +
        '<p style="font-size:0.82rem;color:#6b8a6f;margin-bottom:16px;line-height:1.5;">Las visitas son los martes y jueves por la tarde. Si me dices cuál te viene mejor, llamo ya con la propuesta.</p>' +
        '<div style="display:flex;flex-direction:column;gap:16px;">' +
          '<div><label class="form-label" for="pf-preferencia">¿Qué tarde te viene mejor?</label>' +
            '<select id="pf-preferencia" class="form-input">' +
              '<option value="">Me da igual</option>' +
              '<option>Martes por la tarde</option>' +
              '<option>Jueves por la tarde</option>' +
              '<option>Ninguna de las dos</option>' +
            '</select></div>' +
          '<div><label class="form-label" for="pf-comentario">¿Algo que deba saber?</label>' +
            '<textarea id="pf-comentario" rows="3" maxlength="800" class="form-input" style="resize:vertical;" placeholder="La dirección, si corre prisa, a qué hora llamarte..."></textarea></div>' +
          '<div><button type="button" id="pf-extra-enviar" class="form-btn-submit">Enviar</button></div>' +
        '</div>' +
      '</div>';

    campo("pf-whatsapp").addEventListener("click", function () {
      var donde = c.municipio && c.municipio !== "Otro" ? " en " + c.municipio : "";
      var texto = "Hola, soy " + c.nombre + ". Acabo de dejar mis datos en la web para el certificado energético de " +
        (TIPOS[c.tipo_inmueble] || "un inmueble") + donde + ".";
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });

    campo("pf-extra-enviar").addEventListener("click", function () {
      var preferencia = valor("pf-preferencia");
      var comentario = valor("pf-comentario");
      var caja = campo("pf-extra");
      if (!preferencia && !comentario) {
        caja.innerHTML = '<p style="font-size:0.9rem;color:#3d6b43;font-weight:600;margin:0;">Perfecto, lo vemos por teléfono.</p>';
        return;
      }
      var boton = campo("pf-extra-enviar");
      boton.disabled = true;
      boton.textContent = "Enviando...";
      var mensaje = [preferencia && "Prefiere la visita: " + preferencia, comentario].filter(Boolean).join("\n");
      Promise.all([
        // Sin testigo antispam: el del primer envío ya está gastado. La
        // aplicación lo junta con el contacto de antes por el teléfono.
        aLaApp({
          nombre: c.nombre, telefono: c.telefono, municipio: c.municipio, tipo_inmueble: c.tipo_inmueble,
          mensaje: mensaje, pagina: c.pagina, origen: "asistente", empresa: ""
        }),
        porCorreo("Datos añadidos al contacto - " + c.nombre, { nombre: c.nombre, telefono: c.telefono, mensaje: mensaje })
      ]).then(function (res) {
        caja.innerHTML = res[0] || res[1]
          ? '<p style="font-size:0.9rem;color:#3d6b43;font-weight:600;margin:0;">Anotado. Gracias.</p>'
          : '<p style="font-size:0.9rem;color:#555;margin:0;">No se ha podido enviar, pero no pasa nada: me lo cuentas cuando te llame.</p>';
      });
    });

    window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: "smooth" });
  }

  // --- Envío del contacto ---------------------------------------------------
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (enviando) return;
    if (!validar()) return;

    var c = {
      nombre: valor("nombre"),
      telefono: telefonoLimpio(),
      municipio: valor("municipio"),
      tipo_inmueble: tipoElegido(),
      pagina: origenUrl()
    };
    var trampa = valor("campo-empresa");

    var boton = campo("btn-submit");
    var textoBoton = boton.innerHTML;
    var error = campo("pf-error");
    enviando = true;
    boton.disabled = true;
    boton.textContent = "Enviando...";
    if (error) error.style.display = "none";

    // Campo trampa relleno: es un robot. Se le da las gracias y no se manda nada.
    if (trampa) { mostrarGracias(c); return; }

    Promise.all([
      aLaApp({
        nombre: c.nombre, telefono: c.telefono, municipio: c.municipio, tipo_inmueble: c.tipo_inmueble,
        pagina: c.pagina, origen: "asistente", empresa: "", turnstile_token: testigo
      }),
      porCorreo("Nuevo contacto web (portada) - " + c.nombre, {
        nombre: c.nombre,
        telefono: c.telefono,
        municipio: c.municipio,
        tipo_inmueble: c.tipo_inmueble,
        pagina: c.pagina,
        mensaje: "NUEVO CONTACTO DESDE LA PORTADA\n\nNombre: " + c.nombre + "\nTeléfono: " + c.telefono +
          "\nMunicipio: " + c.municipio + "\nTipo de inmueble: " + c.tipo_inmueble + "\nPágina: " + c.pagina +
          "\n\nPide que le llamen. Está en Interesados de la aplicación para pasarlo a expediente."
      })
    ]).then(function (res) {
      if (res[0] || res[1]) {
        avisarAGoogleYMeta(res[0]);
        mostrarGracias(c);
        return;
      }
      // No ha entrado por ninguna de las dos vías: se dice aquí mismo, con la
      // salida a mano, y se deja volver a intentarlo.
      enviando = false;
      boton.disabled = false;
      boton.innerHTML = textoBoton;
      if (error) {
        error.style.display = "block";
        try { error.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (x) { /* da igual */ }
      }
    });
  });
})();

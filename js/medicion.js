/* Medición de contactos (WhatsApp, llamada, correo) para Google Ads / Analytics.
   Para activarla, completa los datos que entrega Google Ads:
   ADS_ID    = "AW-123456789"          (Objetivos > Conversiones > Configurar etiqueta)
   LABEL_WA  = etiqueta de la conversión "Clic WhatsApp"
   LABEL_TEL = etiqueta de la conversión "Clic llamada"
   GA4_ID    = "G-XXXXXXX" (opcional, Google Analytics)
   Mientras estén vacíos no se carga nada de Google. */
(function () {
  var ADS_ID = "AW-18639792597";
  var LABEL_WA = "JJGbCMmfnc4dENXTkrhF";
  var LABEL_TEL = "lhGtCMyfnc4dENXTkrhF";
  var GA4_ID = "";

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  var ids = [ADS_ID, GA4_ID].filter(Boolean);
  if (ids.length) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ids[0];
    document.head.appendChild(s);
    window.gtag("js", new Date());
    ids.forEach(function (id) { window.gtag("config", id); });
  }

  function tipoDe(href) {
    if (/^tel:/i.test(href)) return "llamada";
    if (/^mailto:/i.test(href)) return "correo";
    if (/(api\.whatsapp\.com|wa\.me|web\.whatsapp\.com)/i.test(href)) return "whatsapp";
    return null;
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var tipo = tipoDe(a.getAttribute("href") || "");
    if (!tipo) return;
    window.gtag("event", "contacto", { metodo: tipo, pagina: location.pathname, transport_type: "beacon" });
    var label = { whatsapp: LABEL_WA, llamada: LABEL_TEL }[tipo];
    if (ADS_ID && label) {
      window.gtag("event", "conversion", { send_to: ADS_ID + "/" + label, transport_type: "beacon" });
    }
  }, true);
})();

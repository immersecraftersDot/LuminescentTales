// Contador de visitas oculto de ImmerseCrafters.
// No muestra nada en la pagina: solo avisa a ServerDot de que esta
// pagina se ha cargado, para verlo en el Panel ServerDot (privado).
// Sin cookies y sin datos del visitante; solo va la ruta de la pagina.
(function () {
  try {
    var host = location.hostname;
    if (host !== "immersecrafters.es" && host !== "www.immersecrafters.es") return;
    var pagina = location.pathname;
    if (pagina === "/index.html") pagina = "/";
    else if (pagina.slice(-11) === "/index.html") pagina = pagina.slice(0, -10);
    var datos = JSON.stringify({ pagina: pagina });
    var url = "https://serverdot.tail5b21c5.ts.net/api/visita-web";
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([datos], { type: "text/plain" }));
    } else if (window.fetch) {
      fetch(url, {
        method: "POST",
        body: datos,
        headers: { "Content-Type": "text/plain" },
        keepalive: true,
        mode: "no-cors"
      }).catch(function () {});
    }
  } catch (e) { /* el contador nunca debe romper la web */ }
})();

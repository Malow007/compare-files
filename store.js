// Si la página se abrió con ?cid=<código> (por ejemplo desde un anuncio),
// ese código reemplaza al del enlace a Microsoft Store. Así la tienda sabe,
// en total y sin identificar a nadie, de dónde vino la instalación.
(function () {
  var m = /[?&]cid=([a-z0-9_]{1,40})(?:&|$)/.exec(location.search);
  if (!m) return;
  var links = document.querySelectorAll('a[href^="https://apps.microsoft.com/detail/"]');
  for (var i = 0; i < links.length; i++) {
    var u = new URL(links[i].href);
    u.searchParams.set("cid", m[1]);
    links[i].href = u.toString();
  }
})();

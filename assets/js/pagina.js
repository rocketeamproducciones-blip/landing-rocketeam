/* Rocketeam — script de las páginas de servicio (menú y año) */
(function () {
  'use strict';
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
  if (!nav) return;
  var marcar = function () { nav.classList.toggle('is-stuck', window.scrollY > 24); };
  marcar();
  window.addEventListener('scroll', marcar, { passive: true });
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var abierto = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(abierto));
      toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }
})();

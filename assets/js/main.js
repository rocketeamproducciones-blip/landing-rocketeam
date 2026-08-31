/* ==========================================================================
   Rocketeam Producciones — Lógica de la landing
   Depende de assets/js/datos.js (CONFIG, MARCAS, FILTROS, PREGUNTAS)
   ========================================================================== */
(function () {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ====================================================================
     NAV
     ==================================================================== */
  const nav = $('#nav');
  const navToggle = $('#navToggle');
  const navLinks = $('#navLinks');

  const marcarScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 24);
  marcarScroll();
  window.addEventListener('scroll', marcarScroll, { passive: true });

  navToggle.addEventListener('click', () => {
    const abierto = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(abierto));
    navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Enlace activo según la sección visible
  const secciones = ['servicios', 'marcas', 'proceso', 'inversion'].map((id) => $('#' + id)).filter(Boolean);
  if ('IntersectionObserver' in window && secciones.length) {
    const obsNav = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        $$('.nav__links a[href^="#"]').forEach((a) =>
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secciones.forEach((s) => obsNav.observe(s));
  }

  /* ====================================================================
     REVEAL al hacer scroll
     ==================================================================== */
  if ('IntersectionObserver' in window) {
    const obsRv = new IntersectionObserver((entradas, obs) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-vis');
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach((el) => obsRv.observe(el));
  } else {
    $$('.rv').forEach((el) => el.classList.add('is-vis'));
  }

  /* ====================================================================
     TIRA DE MARCAS (marquee)
     ==================================================================== */
  const tira = $('#tiraMarcas');
  if (tira && MARCAS.length) {
    const grupo = MARCAS.map((m) => `<span class="tira__item">${esc(m.nombre)}</span>`).join('');
    // Dos grupos idénticos: la animación desplaza el 50% del ancho total.
    tira.innerHTML = `<div class="tira__grupo">${grupo}</div><div class="tira__grupo" aria-hidden="true">${grupo}</div>`;
  }

  /* ====================================================================
     MARCAS + SU MEJOR CONTENIDO (con filtros)
     ==================================================================== */
  const grid = $('#gridCasos');
  const conteo = $('#conteo');
  const estado = { servicio: 'todos', sector: 'todos' };

  const servicios = (m) => (Array.isArray(m.servicio) ? m.servicio : [m.servicio]).filter(Boolean);

  /* De un enlace de Instagram/TikTok/YouTube saca la URL para incrustar.
     Devuelve null si no reconocemos el formato: ahí solo abrimos el enlace. */
  function urlIncrustable(url) {
    if (!url) return null;
    const ig = url.match(/instagram\.com\/(?:reel|reels|p|tv)\/([\w-]+)/i);
    if (ig) return `https://www.instagram.com/reel/${ig[1]}/embed/`;
    const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]+)/i);
    if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
    const tk = url.match(/tiktok\.com\/.*\/video\/(\d+)/i);
    if (tk) return `https://www.tiktok.com/embed/v2/${tk[1]}`;
    return null;
  }

  function pintarCasos() {
    grid.innerHTML = MARCAS.map((m, i) => {
      const servs = servicios(m);
      const reel = m.reel || {};
      const etiqueta = FILTROS.servicio[servs[0]] || '';
      const inicial = m.nombre.charAt(0);

      const cabecera = m.logo
        ? `<img src="${esc(m.logo)}" alt="${esc(m.nombre)}" loading="lazy">`
        : `<span class="caso__wordmark">${esc(m.nombre)}</span>`;

      const fondo = reel.poster
        ? `<img src="${esc(reel.poster)}" alt="Contenido más visto de ${esc(m.nombre)}" loading="lazy">`
        : `<span class="caso__ph" data-inicial="${esc(inicial)}" aria-hidden="true"></span>`;

      const vistas = reel.vistas
        ? `<span class="caso__vistas"><b>${esc(reel.vistas)}</b> reproducciones</span>` : '';
      const tag = etiqueta ? `<span class="caso__tag">${esc(etiqueta)}</span>` : '';
      const play = reel.url ? '<span class="caso__play" aria-hidden="true"></span>' : '';

      return `
        <article class="caso" data-i="${i}" data-servicio="${esc(servs.join(' '))}" data-sector="${esc(m.sector || '')}">
          <div class="caso__logo">${cabecera}</div>
          <button type="button" class="caso__reel" data-caso="${i}" ${reel.url ? '' : 'disabled'}
                  aria-label="${reel.url ? 'Ver el contenido más visto de ' + esc(m.nombre) : esc(m.nombre)}">
            ${fondo}<span class="caso__velo" aria-hidden="true"></span>${tag}${play}${vistas}
          </button>
          <div class="caso__pie">
            <span>${esc(FILTROS.sector[m.sector] || m.sector || '')}</span>
            ${m.instagram ? `<a href="${esc(m.instagram)}" target="_blank" rel="noopener">Ver perfil ↗</a>` : ''}
          </div>
        </article>`;
    }).join('');
  }

  function aplicarFiltros() {
    let visibles = 0;
    $$('.caso', grid).forEach((el) => {
      const okServicio = estado.servicio === 'todos' ||
        el.dataset.servicio.split(' ').includes(estado.servicio);
      const okSector = estado.sector === 'todos' || el.dataset.sector === estado.sector;
      const visible = okServicio && okSector;
      el.classList.toggle('is-oculta', !visible);
      if (visible) visibles++;
    });

    $('#vacio')?.remove();
    if (!visibles) {
      grid.insertAdjacentHTML('beforeend', `
        <div class="vacio" id="vacio">
          <strong>Todavía no publicamos un caso con esa combinación</strong>
          <p>No significa que no sepamos hacerlo. Cuéntanos tu proyecto y te mostramos material similar.</p>
          <a href="#agenda" class="btn btn--ghost">Agendar una cita</a>
        </div>`);
    }
    conteo.textContent = visibles === 1 ? '1 marca' : `${visibles} marcas`;
  }

  /* Solo mostramos los filtros que de verdad tienen marcas detrás. */
  function pintarFiltros() {
    $$('.filtro-grupo').forEach((grupo) => {
      const tipo = grupo.dataset.tipo;
      const usados = new Set();
      MARCAS.forEach((m) => (tipo === 'servicio' ? servicios(m) : [m.sector]).forEach((v) => usados.add(v)));

      const opciones = Object.entries(FILTROS[tipo]).filter(([clave]) => usados.has(clave));
      if (!opciones.length) { grupo.hidden = true; return; }

      grupo.insertAdjacentHTML('beforeend', [['todos', 'Todos'], ...opciones].map(([clave, txt]) =>
        `<button type="button" class="chip" data-tipo="${tipo}" data-valor="${clave}"
           aria-pressed="${clave === 'todos'}">${esc(txt)}</button>`).join(''));
    });

    $('#filtros').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      const { tipo, valor } = chip.dataset;
      estado[tipo] = valor;
      $$(`.chip[data-tipo="${tipo}"]`).forEach((c) =>
        c.setAttribute('aria-pressed', String(c === chip)));
      aplicarFiltros();
    });
  }

  /* ---------- Visor del reel ---------- */
  const visor = $('#visor');
  const visorMarco = $('#visorMarco');
  const visorTitulo = $('#visorTitulo');
  const visorLink = $('#visorLink');
  let ultimoFoco = null;

  function abrirVisor(i) {
    const m = MARCAS[i];
    const url = m.reel?.url;
    if (!url) return;
    const incrustable = urlIncrustable(url);

    ultimoFoco = document.activeElement;
    visorTitulo.textContent = m.nombre;
    visorLink.href = url;
    visorLink.textContent = url.includes('tiktok') ? 'Ver en TikTok'
      : url.includes('youtu') ? 'Ver en YouTube' : 'Ver en Instagram';
    visorMarco.innerHTML = incrustable
      ? `<iframe src="${esc(incrustable)}" title="${esc(m.nombre)}" allowfullscreen loading="lazy"></iframe>`
      : `<div class="cal-fallback"><p>Este contenido se abre directamente en la red social.</p></div>`;

    visor.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.visor__x').focus();
  }

  function cerrarVisor() {
    visor.hidden = true;
    visorMarco.innerHTML = '';          // detiene la reproducción
    document.body.style.overflow = '';
    ultimoFoco?.focus();
  }

  if (grid) {
    pintarCasos();
    pintarFiltros();
    aplicarFiltros();

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.caso__reel');
      if (btn && !btn.disabled) abrirVisor(Number(btn.dataset.caso));
    });
    visor.addEventListener('click', (e) => { if (e.target.closest('[data-cerrar]')) cerrarVisor(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !visor.hidden) cerrarVisor(); });
  }

  /* ====================================================================
     CALIFICADOR
     ==================================================================== */
  const wizPasos = $('#wizPasos');
  const wizBarra = $('#wizBarra');
  const wizPasoTxt = $('#wizPasoTxt');
  const wizAcciones = $('#wizAcciones');
  const btnSiguiente = $('#btnSiguiente');
  const btnAtras = $('#btnAtras');
  const resultado = $('#resultado');

  const TOTAL = PREGUNTAS.length + 1;   // preguntas + paso de contacto
  let indice = 0;
  const respuestas = {};

  function pintarWizard() {
    const pasosPreguntas = PREGUNTAS.map((p, i) => `
      <fieldset class="wiz__paso" data-paso="${i}">
        <legend class="wiz__pregunta">${esc(p.titulo)}</legend>
        <p class="wiz__ayuda">${esc(p.ayuda)}</p>
        <div class="opciones">
          ${p.opciones.map((o, j) => `
            <button type="button" class="opcion" aria-pressed="false"
                    data-pregunta="${esc(p.id)}" data-opcion="${j}">
              <span class="opcion__marca" aria-hidden="true"></span>
              <span class="opcion__txt"><b>${esc(o.v)}</b><span>${esc(o.d)}</span></span>
            </button>`).join('')}
        </div>
      </fieldset>`).join('');

    const pasoContacto = `
      <fieldset class="wiz__paso" data-paso="${PREGUNTAS.length}">
        <legend class="wiz__pregunta">¿Con quién hablamos?</legend>
        <p class="wiz__ayuda">Solo para llegar a la cita con tu perfil ya revisado.</p>
        <div class="campo">
          <label for="fNombre">Tu nombre *</label>
          <input id="fNombre" name="nombre" type="text" autocomplete="name" required>
        </div>
        <div class="campo">
          <label for="fMarca">Nombre de la marca *</label>
          <input id="fMarca" name="marca" type="text" autocomplete="organization" required>
        </div>
        <div class="campo">
          <label for="fWhatsapp">WhatsApp *</label>
          <input id="fWhatsapp" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" placeholder="300 000 0000" required>
        </div>
        <div class="campo">
          <label for="fEmail">Correo (opcional)</label>
          <input id="fEmail" name="email" type="email" autocomplete="email">
        </div>
        <div class="campo">
          <label for="fMensaje">¿Algo que debamos saber? (opcional)</label>
          <textarea id="fMensaje" name="mensaje" rows="3"></textarea>
        </div>
      </fieldset>`;

    wizPasos.innerHTML = pasosPreguntas + pasoContacto;
  }

  function irA(n) {
    indice = n;
    $$('.wiz__paso', wizPasos).forEach((el) =>
      el.classList.toggle('is-activo', Number(el.dataset.paso) === indice));
    wizBarra.style.width = ((indice / TOTAL) * 100) + '%';
    wizPasoTxt.textContent = `Paso ${indice + 1} de ${TOTAL}`;
    btnAtras.hidden = indice === 0;
    const ultimo = indice === TOTAL - 1;
    btnSiguiente.textContent = ultimo ? 'Ver mi resultado' : 'Siguiente';
    btnSiguiente.disabled = !pasoValido();
  }

  function pasoValido() {
    if (indice < PREGUNTAS.length) return respuestas[PREGUNTAS[indice].id] !== undefined;
    return ['fNombre', 'fMarca', 'fWhatsapp'].every((id) => $('#' + id).value.trim().length > 1);
  }

  wizPasos.addEventListener('click', (e) => {
    const btn = e.target.closest('.opcion');
    if (!btn) return;
    const { pregunta, opcion } = btn.dataset;
    respuestas[pregunta] = Number(opcion);
    $$(`.opcion[data-pregunta="${pregunta}"]`).forEach((o) =>
      o.setAttribute('aria-pressed', String(o === btn)));
    btnSiguiente.disabled = false;
  });

  wizPasos.addEventListener('input', () => { btnSiguiente.disabled = !pasoValido(); });

  btnAtras.addEventListener('click', () => irA(Math.max(0, indice - 1)));
  btnSiguiente.addEventListener('click', () => {
    if (!pasoValido()) return;
    if (indice < TOTAL - 1) { irA(indice + 1); wizPasos.scrollIntoView({ block: 'nearest' }); }
    else mostrarResultado();
  });

  /* ---------- Evaluación ---------- */
  function evaluar() {
    let puntaje = 0;
    let descartado = false;
    const detalle = PREGUNTAS.map((p) => {
      const op = p.opciones[respuestas[p.id]];
      puntaje += op.puntos;
      if (op.descarta) descartado = true;
      return { pregunta: p.titulo, respuesta: op.v };
    });
    return { puntaje, detalle, califica: !descartado && puntaje >= CONFIG.puntajeMinimo };
  }

  function datosContacto() {
    return {
      nombre: $('#fNombre').value.trim(),
      marca: $('#fMarca').value.trim(),
      whatsapp: $('#fWhatsapp').value.trim(),
      email: $('#fEmail').value.trim(),
      mensaje: $('#fMensaje').value.trim()
    };
  }

  function enlaceWhatsapp(ev, c, califica) {
    const lineas = [
      califica
        ? '¡Hola Rocketeam! Completé el filtro en la web y quiero agendar mi diagnóstico.'
        : '¡Hola Rocketeam! Completé el filtro en la web y quiero contarles mi caso.',
      '',
      `Nombre: ${c.nombre}`,
      `Marca: ${c.marca}`,
      c.email ? `Correo: ${c.email}` : null,
      '',
      ...ev.detalle.map((d) => `• ${d.pregunta} → ${d.respuesta}`),
      c.mensaje ? `\nNota: ${c.mensaje}` : null
    ].filter((l) => l !== null);
    return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lineas.join('\n'))}`;
  }

  function bloqueCalendly(c) {
    if (!CONFIG.calendly) {
      return `
        <div class="cal-embed">
          <div class="cal-fallback">
            <p><strong style="color:var(--blanco)">El calendario se conecta en un momento.</strong></p>
            <p>Mientras tanto, escríbenos por WhatsApp con el botón de abajo: tu resumen ya va redactado
            y te confirmamos el horario en minutos.</p>
          </div>
        </div>`;
    }
    const url = new URL(CONFIG.calendly);
    url.searchParams.set('hide_gdpr_banner', '1');
    url.searchParams.set('background_color', '0d0d0d');
    url.searchParams.set('text_color', 'f7f6f4');
    url.searchParams.set('primary_color', 'c8102e');
    if (c.nombre) url.searchParams.set('name', c.nombre);
    if (c.email) url.searchParams.set('email', c.email);
    return `<div class="cal-embed"><iframe src="${esc(url.toString())}" title="Agenda tu cita con Rocketeam Producciones" loading="lazy"></iframe></div>`;
  }

  function mostrarResultado() {
    const ev = evaluar();
    const c = datosContacto();
    const wa = enlaceWhatsapp(ev, c, ev.califica);

    const resumen = `
      <dl class="resumen">
        ${ev.detalle.map((d) => `
          <div><dt>${esc(d.pregunta.replace(/^¿|\?$/g, ''))}</dt><dd>${esc(d.respuesta)}</dd></div>`).join('')}
      </dl>`;

    resultado.innerHTML = ev.califica
      ? `
        <span class="resultado__sello">Tu marca califica</span>
        <h3>${esc(c.nombre.split(' ')[0])}, hablemos.</h3>
        <p class="mut">
          Por lo que nos cuentas de <strong style="color:var(--blanco)">${esc(c.marca)}</strong>,
          somos el equipo indicado. Elige el horario que te sirva para la sesión de diagnóstico de 30 minutos.
        </p>
        ${resumen}
        ${bloqueCalendly(c)}
        <div class="btn-row">
          <a href="${esc(wa)}" target="_blank" rel="noopener" class="btn btn--rojo">Enviar mi resumen por WhatsApp</a>
          <button type="button" class="btn btn--linea" id="btnReiniciar">Volver a empezar</button>
        </div>`
      : `
        <span class="resultado__sello neutro">Todavía no es el momento</span>
        <h3>Seamos honestos contigo.</h3>
        <p class="mut">
          Con lo que nos cuentas de <strong style="color:var(--blanco)">${esc(c.marca)}</strong>,
          un plan mensual completo no sería la mejor inversión hoy. Preferimos decírtelo antes
          que venderte algo que no te va a rendir.
        </p>
        ${resumen}
        <p class="mut"><strong style="color:var(--blanco)">Lo que sí podemos hacer ahora:</strong></p>
        <ul class="agenda__intro" style="display:grid;gap:.9rem;margin:1rem 0 1.8rem">
          <li>Cotizarte un proyecto puntual: un video, una sesión de fotos o el cubrimiento de un evento.</li>
          <li>Dejarte una recomendación concreta por WhatsApp, sin compromiso.</li>
          <li>Retomar cuando tu marca esté lista: escríbenos y lo revisamos de nuevo.</li>
        </ul>
        <div class="btn-row">
          <a href="${esc(wa)}" target="_blank" rel="noopener" class="btn btn--rojo">Cotizar un proyecto puntual</a>
          <button type="button" class="btn btn--linea" id="btnReiniciar">Volver a empezar</button>
        </div>`;

    $('#wizForm').hidden = true;
    wizAcciones.hidden = true;
    resultado.classList.add('is-activo');
    wizBarra.style.width = '100%';
    wizPasoTxt.textContent = ev.califica ? 'Calificación completada' : 'Resultado';
    resultado.scrollIntoView({ behavior: 'smooth', block: 'start' });

    $('#btnReiniciar').addEventListener('click', () => {
      Object.keys(respuestas).forEach((k) => delete respuestas[k]);
      $('#wizForm').reset();
      $$('.opcion', wizPasos).forEach((o) => o.setAttribute('aria-pressed', 'false'));
      resultado.classList.remove('is-activo');
      resultado.innerHTML = '';
      $('#wizForm').hidden = false;
      wizAcciones.hidden = false;
      irA(0);
      $('#agenda').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (wizPasos) {
    pintarWizard();
    irA(0);
  }

  /* ====================================================================
     Varios
     ==================================================================== */
  $('#anio').textContent = new Date().getFullYear();
})();

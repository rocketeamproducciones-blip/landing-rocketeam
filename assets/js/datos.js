/* ==========================================================================
   Rocketeam Producciones — CONTENIDO EDITABLE
   Este es el único archivo que necesitas tocar para actualizar la landing.
   ========================================================================== */

const CONFIG = {
  /* --- Contacto --- */
  whatsapp: '573043067926',                       // sin +, sin espacios
  email: 'rocketeamproducciones@gmail.com',
  instagram: 'rocketeam_producciones',

  /* --- Calendly ---------------------------------------------------------
     Pega aquí el enlace de tu evento, por ejemplo:
     'https://calendly.com/rocketeamproducciones/diagnostico-30min'
     Mientras esté vacío, a quien califique se le muestra el botón de
     WhatsApp con el resumen del lead ya redactado.
  ---------------------------------------------------------------------- */
  calendly: '',

  /* Puntaje mínimo (sobre 15) para que una marca pueda agendar */
  puntajeMinimo: 10
};

/* ==========================================================================
   MARCAS Y SU MEJOR CONTENIDO
   --------------------------------------------------------------------------
   Una tarjeta por marca: arriba el logo, abajo la previsualización del reel.
   Al hacer clic se abre el contenido sin salir del sitio.

   nombre     Nombre de la marca, como se debe leer en el sitio.
   sector     Etiqueta corta. Debe existir en FILTROS.sector (abajo).
   servicio   Qué le hacemos a esa marca. Claves de FILTROS.servicio.
   logo       'assets/img/marcas/archivo.png' — PNG con fondo transparente.
              Si es null se muestra el nombre en tipografía de marca.
   instagram  URL del perfil de la marca.
   reel       url     enlace al reel
              poster  'assets/img/portafolio/archivo.jpg' — captura vertical
                      del reel (9:16). Si es null se usa un fondo de marca.
              vistas  texto libre: '128 K', '1,2 M', '45.300'... o null

   ⚠️ DOS COSAS POR CONFIRMAR EN CADA MARCA:
      1. `servicio` — quedó en ['audiovisual','redes'] para todas porque no
         sé qué le prestamos a cada una. Agrega 'pauta', 'diseno' o 'eventos'
         donde corresponda.
      2. `reel.url` — es el reel FIJADO en cada perfil, no necesariamente el
         más visto (las reproducciones no son públicas). Cámbialo por el que
         diga tu Insights y llena `vistas`.
   ========================================================================== */
const MARCAS = [
  {
    nombre: 'BNJ Producciones',
    sector: 'eventos',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/bnj-producciones.jpg',
    instagram: 'https://www.instagram.com/bnjproducciones/',
    reel: { url: 'https://www.instagram.com/reel/DUEWXDtD9Fu/', poster: 'assets/img/portafolio/bnj-producciones.jpg', vistas: null }
  },
  {
    nombre: 'Nuaj Spa',
    sector: 'bienestar',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/nuaj-spa.jpg',
    instagram: 'https://www.instagram.com/nuajspa/',
    reel: { url: 'https://www.instagram.com/reel/Db3blWuRQMk/', poster: 'assets/img/portafolio/nuaj-spa.jpg', vistas: null }
  },
  {
    nombre: 'Abbi Project',
    sector: 'moda',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/abbi-project.jpg',
    instagram: 'https://www.instagram.com/abbiproject/',
    reel: { url: 'https://www.instagram.com/reel/DOZIow1Eb4_/', poster: 'assets/img/portafolio/abbi-project.jpg', vistas: null }
  },
  {
    nombre: 'Jena Calzado',
    sector: 'moda',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/jena-calzado.jpg',
    instagram: 'https://www.instagram.com/jena_calzado/',
    reel: { url: 'https://www.instagram.com/reel/DSVlj_2EYMP/', poster: 'assets/img/portafolio/jena-calzado.jpg', vistas: null }
  },
  {
    nombre: 'King Store',
    sector: 'moda',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/king-store.jpg',
    instagram: 'https://www.instagram.com/kingstorecol_/',
    reel: { url: 'https://www.instagram.com/reel/DckEc19pqY4/', poster: 'assets/img/portafolio/king-store.jpg', vistas: null }
  },
  {
    nombre: 'Cases & Covers Colombia',
    sector: 'tecnologia',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/cases-covers.jpg',
    instagram: 'https://www.instagram.com/casescoverscolombia/',
    reel: { url: 'https://www.instagram.com/reel/DRdeG9UjO8o/', poster: 'assets/img/portafolio/cases-covers.jpg', vistas: null }
  },
  {
    nombre: 'AKA Açaí',
    sector: 'gastronomia',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/aka-acai.jpg',
    instagram: 'https://www.instagram.com/aka_acai/',
    reel: { url: 'https://www.instagram.com/reel/DWj51dggvTz/', poster: 'assets/img/portafolio/aka-acai.jpg', vistas: null }
  },
  {
    nombre: 'Cebiem Mental Salud',
    sector: 'salud',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/cebiem.jpg',
    instagram: 'https://www.instagram.com/cebiem.mentalsalud/',
    reel: { url: 'https://www.instagram.com/reel/DRdPTqnklJn/', poster: 'assets/img/portafolio/cebiem.jpg', vistas: null }
  },
  {
    nombre: 'GLS Trading',
    sector: 'importaciones',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/gls-trading.jpg',
    instagram: 'https://www.instagram.com/glstrading/',
    reel: { url: 'https://www.instagram.com/reel/DYXJn2LRF-y/', poster: 'assets/img/portafolio/gls-trading.jpg', vistas: null }
  },
  {
    nombre: 'Hito Constructora',
    sector: 'construccion',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/hito-constructora.jpg',
    instagram: 'https://www.instagram.com/constructora.hito/',
    reel: { url: 'https://www.instagram.com/reel/DVwr_lIkXkZ/', poster: 'assets/img/portafolio/hito-constructora.jpg', vistas: null }
  },
  {
    nombre: 'Jardín de Sabores',
    sector: 'gastronomia',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/jardin-de-sabores.jpg',
    instagram: 'https://www.instagram.com/jardindesabores/',
    reel: { url: 'https://www.instagram.com/reel/DbEqx4Cu8hX/', poster: 'assets/img/portafolio/jardin-de-sabores.jpg', vistas: null }
  },
  {
    nombre: 'Edufor Soluciones',
    sector: 'educacion',
    servicio: ['audiovisual', 'redes'],
    logo: 'assets/img/marcas/edufor.jpg',
    instagram: 'https://www.instagram.com/eduforsoluciones/',
    reel: { url: 'https://www.instagram.com/reel/DQ7nsKvCX4P/', poster: 'assets/img/portafolio/edufor.jpg', vistas: null }
  }
];

/* Etiquetas de los filtros. El orden es el que se muestra en pantalla.
   Solo aparece en el sitio el filtro que tenga al menos una marca detrás. */
const FILTROS = {
  servicio: {
    audiovisual: 'Audiovisual',
    redes: 'Redes',
    pauta: 'Pauta',
    diseno: 'Diseño',
    eventos: 'Eventos'
  },
  sector: {
    gastronomia: 'Gastronomía',
    moda: 'Moda y calzado',
    bienestar: 'Bienestar',
    salud: 'Salud',
    construccion: 'Construcción',
    tecnologia: 'Tecnología',
    importaciones: 'Importaciones',
    educacion: 'Educación',
    eventos: 'Eventos'
  }
};

/* ==========================================================================
   CALIFICADOR
   `puntos` suma al puntaje total (máximo 15).
   `descarta: true` deja a esa marca fuera del agendamiento por sí sola.
   Ninguna pregunta revela nuestros precios: el presupuesto se propone
   después del diagnóstico.
   ========================================================================== */
const PREGUNTAS = [
  {
    id: 'servicio',
    titulo: '¿Qué necesita tu marca hoy?',
    ayuda: 'Elige lo que más se acerque. Si es una mezcla, lo afinamos en la cita.',
    opciones: [
      { v: 'Manejo de redes + contenido', d: 'Quiero un equipo que se encargue de todo el mes.', puntos: 3 },
      { v: 'Solo producción audiovisual', d: 'Videos, fotos o piezas puntuales de alta calidad.', puntos: 3 },
      { v: 'Pauta y campañas', d: 'Ya tengo contenido, necesito que llegue a más gente.', puntos: 2 },
      { v: 'Construir la marca desde cero', d: 'Identidad, línea visual y arranque en redes.', puntos: 2 },
      { v: 'Cubrimiento de un evento', d: 'Una fecha específica que hay que documentar bien.', puntos: 2 }
    ]
  },
  {
    id: 'etapa',
    titulo: '¿En qué momento está tu negocio?',
    ayuda: 'Sé honesto: de esto depende que la propuesta tenga sentido.',
    opciones: [
      { v: 'Vendo bien y quiero escalar', d: 'Tengo operación sólida y busco crecer en serio.', puntos: 3 },
      { v: 'Vendo, pero comunico mal', d: 'El negocio funciona; la imagen digital no lo refleja.', puntos: 3 },
      { v: 'Estoy empezando', d: 'Marca nueva o relanzamiento, con producto ya listo.', puntos: 2 },
      { v: 'Solo estoy explorando ideas', d: 'Todavía no hay un producto o servicio en marcha.', puntos: 0, descarta: true }
    ]
  },
  {
    id: 'presupuesto',
    titulo: '¿Cómo estás con el presupuesto?',
    ayuda: 'No publicamos tarifas: cotizamos después de entender tu caso. Esto solo nos dice si podemos avanzar.',
    opciones: [
      { v: 'Tengo un presupuesto mensual asignado', d: 'Ya hay una cifra reservada para marketing este año.', puntos: 3 },
      { v: 'Tengo presupuesto, propónganme el alcance', d: 'Sé cuánto puedo invertir; quiero que ustedes armen la propuesta.', puntos: 3 },
      { v: 'Es para un proyecto puntual', d: 'Un video, un evento o una sesión, con presupuesto aparte.', puntos: 2 },
      { v: 'Aún no tengo presupuesto asignado', d: 'Estoy averiguando antes de destinar dinero a esto.', puntos: 0, descarta: true }
    ]
  },
  {
    id: 'plazo',
    titulo: '¿Cuándo quieres empezar?',
    ayuda: 'Agendamos según disponibilidad real del equipo.',
    opciones: [
      { v: 'Lo antes posible', d: 'Ya tengo la decisión tomada.', puntos: 3 },
      { v: 'Este mes', d: 'Estoy cerrando detalles.', puntos: 3 },
      { v: 'En 2 o 3 meses', d: 'Quiero dejar todo listo con tiempo.', puntos: 2 },
      { v: 'Aún no tengo fecha', d: 'Solo estoy pidiendo información.', puntos: 0, descarta: true }
    ]
  },
  {
    id: 'ubicacion',
    titulo: '¿Dónde opera tu marca?',
    ayuda: 'La producción presencial la cubrimos desde Cúcuta.',
    opciones: [
      { v: 'Cúcuta y área metropolitana', d: 'Producción presencial sin recargo.', puntos: 3 },
      { v: 'Norte de Santander', d: 'Se cotiza el desplazamiento.', puntos: 3 },
      { v: 'Otra ciudad de Colombia', d: 'Gestión remota + viajes de producción.', puntos: 2 },
      { v: 'Fuera de Colombia', d: 'Estrategia, diseño y pauta en remoto.', puntos: 1 }
    ]
  }
];

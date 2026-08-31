# Rocketeam Producciones — Landing page

Landing estática (HTML + CSS + JS, sin dependencias ni build).
Estructura: servicios → marcas con su mejor contenido (filtrable) → proceso → inversión →
calificador que abre el calendario solo a quien cumple los requisitos → FAQ.

**No se publican tarifas.** La sección de inversión explica cómo se cotiza —diagnóstico,
alcance, propuesta, arranque— y qué variables definen el presupuesto, sin dar cifras.

## Cómo verla

```bash
python3 -m http.server 8080
```

## Estructura

```
index.html
assets/
  css/styles.css        estilos (paleta y tipografías de marca)
  js/datos.js           ← CONTENIDO EDITABLE: marcas, filtros, preguntas, contacto
  js/main.js            lógica: filtros, visor de reels, calificador, animaciones
  img/rocketeam-logo.png  logo extraído de tus propuestas, fondo transparente
  img/portafolio/       aquí van las capturas verticales de los reels (9:16)
  img/marcas/           aquí van los logos de las marcas (PNG blanco, fondo transparente)
```

## Cargar las marcas

Todo va en el array `MARCAS` de **`assets/js/datos.js`**. Una entrada por marca:

```js
{
  nombre: 'Nombre de la marca',
  sector: 'gastronomia',                       // clave de FILTROS.sector
  servicio: ['audiovisual', 'redes'],          // claves de FILTROS.servicio
  logo: 'assets/img/marcas/nombre.png',        // o null → se muestra el nombre
  instagram: 'https://instagram.com/lamarca',
  reel: {
    url: 'https://www.instagram.com/reel/CODIGO/',  // el contenido más visto
    poster: 'assets/img/portafolio/nombre.jpg',     // captura vertical, o null
    vistas: '128 K'                                 // texto libre, o null
  }
}
```

- La tarjeta muestra **el logo arriba** y **la previsualización del reel abajo**;
  al hacer clic se abre en un visor sin salir del sitio.
- Los enlaces de **Instagram, TikTok y YouTube** se incrustan automáticamente.
- Los filtros de servicio y sector **se generan solos**: solo aparece la opción
  que tenga al menos una marca detrás.
- Si una marca no tiene `logo`, se muestra su nombre en tipografía de marca — se ve bien igual.
- Si un reel no tiene `poster`, se usa un fondo de marca con la inicial.

### De dónde sacar el `poster`

Abre el reel, pausa en el fotograma que mejor lo represente y captura la pantalla en vertical.
Guarda el JPG en `assets/img/portafolio/`. No hace falta que sea exacto: la tarjeta recorta a 9:16.

## Cómo funciona el filtro de agendamiento

Cada respuesta suma puntos (máximo 15). Una marca puede agendar si:

- llega a `CONFIG.puntajeMinimo` (10 por defecto), **y**
- no marcó ninguna opción con `descarta: true`.

Hoy descartan: *"Solo estoy explorando ideas"*, *"Aún no tengo presupuesto asignado"* y
*"Aún no tengo fecha"*. Ninguna pregunta revela nuestras tarifas.

Si califica → resumen + calendario embebido + botón de WhatsApp con el resumen redactado.
Si no califica → mensaje honesto + salida a proyecto puntual, sin cerrarle la puerta.

## Desplegar en Vercel

El proyecto ya está listo: `vercel.json` configurado y el repositorio git inicializado
con el primer commit hecho. No hay nada que compilar — Vercel lo detecta como sitio
estático y lo sirve tal cual.

### Ruta recomendada: GitHub → Vercel

No necesita instalar nada. Además, cada cambio que subas se publica solo.

1. Crea un repositorio **vacío** en [github.com/new](https://github.com/new)
   (sin README, sin .gitignore) — por ejemplo `landing-rocketeam`.
2. Conéctalo y sube el código:

   ```bash
   git remote add origin https://github.com/TU-USUARIO/landing-rocketeam.git
   git push -u origin main
   ```

3. Entra a [vercel.com/new](https://vercel.com/new), elige **Import Git Repository**,
   selecciona el repo y dale **Deploy**. Framework Preset: *Other*. El resto se queda como está.

A partir de ahí, cada `git push` republica el sitio automáticamente.

### Ruta alternativa: Vercel CLI

Requiere Node.js, que **no está instalado en este equipo**. Si prefieres esta vía:

1. Instala Node desde [nodejs.org](https://nodejs.org) (descarga el instalador para macOS).
2. Luego:

   ```bash
   npm install -g vercel
   ```

3. Autentícate y despliega desde la carpeta del proyecto:

   ```bash
   vercel login
   ```

   ```bash
   vercel --prod
   ```

### Dominio propio

En Vercel: **Settings → Domains → Add**. Apuntas el dominio con los registros DNS que
Vercel te muestre y el certificado HTTPS lo emite solo.

### Nota sobre la caché

`vercel.json` cachea `/assets/` solo **1 hora**. Es a propósito: cuando reemplaces un logo
o una portada con el mismo nombre de archivo, el cambio se ve casi de inmediato en vez de
quedar pegado el archivo viejo. Si más adelante quieres máximo rendimiento, sube ese valor.

## Estado de las 12 marcas

Todas cargadas con nombre, sector, perfil de Instagram, logo y portada del reel.
Las imágenes se bajaron de los propios perfiles públicos el 28 de agosto de 2026:

- **Portadas** (`assets/img/portafolio/`): fotograma de portada de cada reel, 720×1280, ~95 KB c/u.
- **Logos** (`assets/img/marcas/`): foto de perfil de Instagram, **100×100 px — provisional**.
  Es el máximo que entrega Instagram sin sesión; la URL viene firmada para ese tamaño.
  Reemplázalos por los logos reales en PNG con fondo transparente cuando los tengas.

## Pendientes

- [ ] **Servicios por marca** — las 12 quedaron en `['audiovisual','redes']` porque no sé
      qué le prestamos a cada una. Agrega `'pauta'`, `'diseno'` o `'eventos'` donde corresponda:
      hoy el filtro de servicio casi no discrimina.
- [ ] **Reel más visto** — el que quedó es el reel *fijado* de cada perfil, no necesariamente
      el más reproducido (Instagram no muestra las reproducciones sin sesión). Revisa tu
      Insights, cambia `reel.url` donde haga falta y llena `reel.vistas`.
- [ ] **Logo de Abbi Project** — la foto de perfil es un retrato de Jenny Duque, no un logo.
- [ ] Reemplazar los 12 logos provisionales de 100×100 por los archivos reales
- [ ] Pegar el enlace de Calendly en `CONFIG.calendly`
- [ ] Confirmar la métrica "+95 K seguidores gestionados" (suma de los seguidores de las
      12 cuentas al 28/08/2026; Instagram redondea las cuentas grandes, así que es aproximada)

/**
 * Carga compartida del catálogo (servicios, categorías y certificaciones) y utilidades comunes.
 * Las rutas se resuelven respecto a la raíz del sitio, calculada a partir de la URL de este
 * mismo script, así que funciona igual desde index.html que desde servicios/<id>.html y bajo
 * el subdirectorio de GitHub Pages (/aws-trainer/).
 */
(function () {
  const RAIZ = new URL('../', document.currentScript.src);

  // Progreso en la cuenta Kopi (assets/cuenta.js, fichero común a todas las webs de estudio): sin cuenta se
  // puede leer todo, pero no evaluarse ni guardar nada. Las preferencias (configuración de los juegos, voz)
  // siguen en el navegador.
  window.KOPI_SITIO = {
    site: 'aws-cert-study',             // {site} de la API (STUDY_SITES en kopi-media-admin); id histórico, no cambiar
    nombre: 'AWS Trainer',
    claves: {
      progreso: 'apuntes-aws.progreso',
      simulacros: 'apuntes-aws.simulacros',
      cola: 'apuntes-aws.cola',
      clasificacion: 'apuntes-aws.clasificacion',
      arquitecto: 'apuntes-aws.arquitecto',
    },
    clavesAntiguas: ['apuntes-aws.sincronizacion'],
    eventoSincronizado: 'aws:sincronizado',
  };
  const cuenta = () => window.KopiCuenta;

  let cache = null;

  function url(ruta) {
    return new URL(ruta, RAIZ).href;
  }

  async function json(ruta) {
    const res = await fetch(url(ruta), { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${ruta}: HTTP ${res.status}`);
    return res.json();
  }

  function cargar() {
    if (!cache) {
      // Se espera también al progreso de la cuenta Kopi: después de cargar(), leerProgreso() ya lo tiene.
      const listo = cuenta() ? cuenta().listo.catch(() => null) : Promise.resolve();
      cache = Promise.all([
        json('data/servicios.json'),
        json('data/categorias.json'),
        json('data/certificaciones.json'),
        listo,
      ]).then(([servicios, categorias, certificaciones]) => ({
        servicios,
        categorias,
        certificaciones,
        servicioPorId: new Map(servicios.map((s) => [s.id, s])),
        categoriaPorId: new Map(categorias.map((c) => [c.id, c])),
        certPorCodigo: new Map(certificaciones.map((c) => [c.codigo, c])),
      }));
    }
    return cache;
  }

  function esc(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  /** Enlace a la página del servicio: la definitiva si está publicado, la genérica si no. */
  function urlServicio(servicio) {
    return servicio.estado === 'publicado'
      ? url(`servicios/${encodeURIComponent(servicio.id)}.html`)
      : url(`servicio.html?id=${encodeURIComponent(servicio.id)}`);
  }

  /**
   * Iconos oficiales de AWS (assets/iconos/), sin modificar. Son decorativos (alt vacío):
   * el nombre del servicio o de la categoría siempre va al lado.
   */
  function iconoCategoria(categoria, clase = 'cat-icon') {
    if (!categoria) return '';
    return `<img class="${clase}" src="${esc(url(`assets/iconos/categorias/${categoria.id}.svg`))}" alt="" loading="lazy">`;
  }

  /** Icono del servicio; si AWS no publica uno propio, el de su categoría. */
  function iconoServicio(servicio, categoria, clase = 'service-icon') {
    if (!servicio.icono) return iconoCategoria(categoria, clase);
    return `<img class="${clase}" src="${esc(url(`assets/iconos/servicios/${servicio.id}.svg`))}" alt="" loading="lazy">`;
  }

  /** "Computación (Compute)" en HTML, con su icono y el nombre en inglés atenuado. */
  function categoriaHtml(categoria) {
    if (!categoria) return '';
    return `${iconoCategoria(categoria)}${esc(categoria.nombre)} <span class="cat-en">(${esc(categoria.nombreEn)})</span>`;
  }

  /** Documentación oficial del servicio; si no hay (servicio retirado), búsqueda en la de AWS. */
  function urlDocumentacion(servicio) {
    return servicio.documentacion
      || `https://docs.aws.amazon.com/search/doc-search.html?searchQuery=${encodeURIComponent(servicio.nombre)}`;
  }

  /**
   * Progreso de estudio, en la cuenta Kopi (assets/cuenta.js; ver aviso legal, privacidad):
   * { "<idServicio>": { "aciertos": ["<idPregunta>", …], "fallos": [...], "total": 12, "finalizado": "2026-09-26" } }.
   * Un servicio está finalizado cuando se han acertado todas sus preguntas al menos una vez.
   * "fallos" (opcional) son las preguntas cuyo último intento fue incorrecto: las que salen en el
   * repaso. Lo leen y escriben assets/preguntas.js (guías y simulacro) y assets/progreso.js.
   */
  const CLAVE_PROGRESO = 'apuntes-aws.progreso';

  /** Valor de una clave de progreso de la cuenta Kopi (o `porDefecto` si no hay o no hay sesión). */
  function leerDeCuenta(clave, porDefecto = {}) {
    const v = cuenta() ? cuenta().leer(clave) : null;
    return v ?? porDefecto;
  }

  /** Guarda una clave de progreso en la cuenta Kopi; false si no se puede (sin sesión aprobada). */
  function escribirEnCuenta(clave, valor) {
    const ok = Boolean(cuenta() && cuenta().escribir(clave, valor ?? null));
    if (ok) document.dispatchEvent(new CustomEvent('aws:guardado', { detail: clave }));
    return ok;
  }

  /** Se puede evaluar y guardar progreso: sesión Kopi aprobada y progreso cargado. */
  const puede = () => Boolean(cuenta() && cuenta().puede());
  const avisoCuenta = (que) => (cuenta() ? cuenta().aviso(que) : '');

  /**
   * Para las páginas que son evaluación o progreso (simulacro, juegos, clasificación, Mi progreso, cola): sin
   * cuenta, deja la cabecera de la página, oculta el resto y pone el aviso de entrar. Devuelve si se puede seguir.
   * Cuando la cuenta queda lista (p. ej. tras entrar en otra pestaña), recarga la página.
   */
  function exigirCuenta(que = 'evaluarte y guardar tu progreso') {
    if (puede()) return true;
    const main = document.querySelector('main');
    const cab = main && main.querySelector('.section-head');
    let caja = document.getElementById('kopi-aviso-pagina');
    if (cab && !caja) {
      for (let n = cab.nextElementSibling; n; n = n.nextElementSibling) n.hidden = true;
      for (let s = cab.closest('section, header')?.nextElementSibling; s; s = s.nextElementSibling) s.hidden = true;
      caja = document.createElement('div');
      caja.id = 'kopi-aviso-pagina';
      cab.after(caja);
    }
    if (caja) caja.innerHTML = avisoCuenta(que);
    if (cuenta() && !exigirCuenta.escuchando) {
      exigirCuenta.escuchando = true;
      cuenta().alCambiar((i) => {
        if (i.puede) location.reload();
        else if (caja) caja.innerHTML = avisoCuenta(que);
      });
    }
    return false;
  }

  function guardarProgreso(id, entrada) {
    const todo = leerProgreso();
    if (entrada) todo[id] = entrada; else delete todo[id];
    escribirEnCuenta(CLAVE_PROGRESO, todo);
  }

  function leerProgreso() {
    const datos = leerDeCuenta(CLAVE_PROGRESO);
    return datos && typeof datos === 'object' ? { ...datos } : {};
  }

  /** Compatibilidad: antes avisaba a cuenta.js de un cambio en localStorage; ahora se guarda directamente. */
  function avisarGuardado() {}

  function estaFinalizado(id, progreso = leerProgreso()) {
    return Boolean(progreso[id] && progreso[id].finalizado);
  }

  /**
   * Cola de estudio (apuntes-aws.cola): { "<idServicio>": "<fecha y hora ISO en que se añadió>" }.
   * La escribe assets/cola-boton.js (botón de cada guía) y la lee cola.html (Mi estudio › Cola), de la
   * primera añadida a la última. Un objeto (y no una lista) para que la primera sincronización con la
   * cuenta Kopi una lo de los dos lados sin perder nada (assets/cuenta.js).
   */
  const CLAVE_COLA = 'apuntes-aws.cola';

  function leerCola() {
    const cola = leerDeCuenta(CLAVE_COLA);
    return cola && typeof cola === 'object' && !Array.isArray(cola) ? { ...cola } : {};
  }

  /** Ids de la cola en orden: primero el que lleva más tiempo. */
  function ordenCola(cola = leerCola()) {
    return Object.keys(cola).sort((a, b) => String(cola[a]).localeCompare(String(cola[b])) || a.localeCompare(b));
  }

  /** Posición (1, 2…) de un servicio en la cola, o 0 si no está. */
  function posicionEnCola(id, cola = leerCola()) {
    return ordenCola(cola).indexOf(id) + 1;
  }

  /** Añade un servicio al final de la cola (si no estaba) o lo quita. */
  function ponerEnCola(id, si) {
    const cola = leerCola();
    if (si && !cola[id]) cola[id] = new Date().toISOString();
    else if (!si) delete cola[id];
    escribirEnCuenta(CLAVE_COLA, Object.keys(cola).length ? cola : null);
  }

  function urlCatalogo(params) {
    const q = new URLSearchParams(params).toString();
    return url(`index.html${q ? `?${q}` : ''}#catalogo`);
  }

  function formatoFecha(iso) {
    const [a, m, d] = iso.split('-');
    return `${d}/${m}/${a}`;
  }

  window.AwsDatos = { url, json, cargar, esc, urlServicio, iconoServicio, iconoCategoria, categoriaHtml, urlCatalogo, urlDocumentacion,
    leerProgreso, guardarProgreso, estaFinalizado, formatoFecha, avisarGuardado,
    leerCola, ordenCola, posicionEnCola, ponerEnCola, claveCola: CLAVE_COLA,
    leerDeCuenta, escribirEnCuenta, puede, avisoCuenta, exigirCuenta };
})();

"use strict";

/* =========================================================
 * Mi librería
 * Estantería interactiva. El catálogo vive en data/books.js
 * (constante BOOKS). Con ?editar en la URL se activa el modo
 * edición, cuyos cambios se guardan en localStorage.
 * ========================================================= */

const STORAGE_KEYS = {
  customBooks: "libreria:mis-libros",
  covers: "libreria:portadas",
};
const LEGACY_KEYS = { books: "libreria-mios", covers: "libreria-portadas" };

const GENRE_ORDER = ["Novela", "Filosofía", "Ensayo", "Historia", "Biografías y memorias", "Desarrollo personal", "Poesía"];
const STATUS_LABELS = { "leído": "Leído", "leyendo": "Leyendo", "pendiente": "Pendiente" };
const COVER_WIDTH = 300;
const EDIT_MODE = new URLSearchParams(location.search).has("editar");

const collator = new Intl.Collator("es", { sensitivity: "base" });
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const dom = {
  bookcase: document.getElementById("case"),
  shelves: document.getElementById("shelves"),
  empty: document.getElementById("empty"),
  openButton: document.getElementById("open"),
  count: document.getElementById("count"),
  search: document.getElementById("search"),
  genre: document.getElementById("genre"),
  sort: document.getElementById("sort"),
  dialog: document.getElementById("book-dialog"),
  dialogBody: document.getElementById("book-dialog-body"),
  editor: document.getElementById("editor"),
  addForm: document.getElementById("add-form"),
  genreList: document.getElementById("genre-list"),
  findCovers: document.getElementById("find-covers"),
  exportButton: document.getElementById("export"),
  editorStatus: document.getElementById("editor-status"),
};

const state = {
  opened: false,
  query: "",
  genre: "",
  sort: "original",
  selectedId: null,
  customBooks: [],
  storedCovers: {},
};

/* ---------- Utilidades ---------- */

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function slugify(text) {
  return normalize(text).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Número estable a partir de un texto, para que cada libro tenga siempre la misma altura. */
function hashCode(text) {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.codePointAt(0)) >>> 0;
  return hash;
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) ?? fallback : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

/* ---------- Datos ---------- */

function allBooks() {
  return BOOKS.concat(state.customBooks);
}

function findBook(id) {
  return allBooks().find((book) => book.id === id);
}

function coverOf(book) {
  return state.storedCovers[book.id] || book.cover || null;
}

function genresOf(books) {
  const genres = [...new Set(books.map((book) => book.genre))];
  return genres.sort((a, b) => {
    const ia = GENRE_ORDER.indexOf(a);
    const ib = GENRE_ORDER.indexOf(b);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? Infinity : ia) - (ib === -1 ? Infinity : ib);
    return collator.compare(a, b);
  });
}

function visibleBooks() {
  const query = normalize(state.query.trim());
  const books = allBooks().filter((book) =>
    (!state.genre || book.genre === state.genre) &&
    (!query || normalize(`${book.title} ${book.author}`).includes(query))
  );
  if (state.sort === "title") books.sort((a, b) => collator.compare(a.title, b.title));
  if (state.sort === "author") books.sort((a, b) => collator.compare(a.author, b.author) || collator.compare(a.title, b.title));
  return books;
}

function createCustomBook(title, author, genre, color) {
  const suffix = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return { id: `${slugify(title)}-${suffix}`, title, author, genre, color, custom: true };
}

function saveCustomBooks() {
  return writeStorage(STORAGE_KEYS.customBooks, state.customBooks);
}

function saveCovers() {
  return writeStorage(STORAGE_KEYS.covers, state.storedCovers);
}

function loadState() {
  state.customBooks = readStorage(STORAGE_KEYS.customBooks, []);
  state.storedCovers = readStorage(STORAGE_KEYS.covers, {});
  migrateLegacyStorage();
}

/** Convierte lo guardado por la versión anterior (arrays y portadas por título). */
function migrateLegacyStorage() {
  const legacyBooks = readStorage(LEGACY_KEYS.books, null);
  const legacyCovers = readStorage(LEGACY_KEYS.covers, null);
  if (!legacyBooks && !legacyCovers) return;

  if (Array.isArray(legacyBooks)) {
    for (const [title, author, color] of legacyBooks) {
      if (title) state.customBooks.push(createCustomBook(title, author || "Desconocido", "Sin clasificar", color || "#8c2f39"));
    }
  }
  if (legacyCovers && typeof legacyCovers === "object") {
    const byTitle = new Map(allBooks().map((book) => [book.title, book]));
    for (const [title, url] of Object.entries(legacyCovers)) {
      const book = byTitle.get(title);
      if (book && !book.cover && !state.storedCovers[book.id]) state.storedCovers[book.id] = url;
    }
  }
  if (saveCustomBooks() && saveCovers()) {
    try {
      localStorage.removeItem(LEGACY_KEYS.books);
      localStorage.removeItem(LEGACY_KEYS.covers);
    } catch { /* sin acceso a localStorage: no hay nada que limpiar */ }
  }
}

/* ---------- Pintar la estantería ---------- */

function render({ animate = false } = {}) {
  const books = visibleBooks();
  const total = allBooks().length;
  const scrollPositions = new Map(
    [...dom.shelves.querySelectorAll(".shelf")].map((shelf) => [shelf.dataset.genre, shelf.querySelector(".track").scrollLeft])
  );

  dom.count.textContent = books.length === total
    ? `${total} libros`
    : `Mostrando ${books.length} de ${total} libros`;

  const shelves = genresOf(books).map((genre, shelfIndex) =>
    createShelf(genre, books.filter((book) => book.genre === genre), shelfIndex, animate)
  );
  dom.shelves.replaceChildren(...shelves);
  dom.empty.hidden = books.length > 0;

  for (const shelf of shelves) {
    const track = shelf.querySelector(".track");
    track.scrollLeft = scrollPositions.get(shelf.dataset.genre) || 0;
    updateArrows(track);
  }
}

function createShelf(genre, books, shelfIndex, animate) {
  const shelf = createElement("section", "shelf");
  const titleId = `shelf-${slugify(genre) || shelfIndex}`;
  shelf.dataset.genre = genre;
  shelf.setAttribute("aria-labelledby", titleId);

  const head = createElement("div", "shelf-head");
  const title = createElement("h2", "shelf-title", genre);
  title.id = titleId;
  const count = createElement("span", "shelf-count", books.length === 1 ? "1 libro" : `${books.length} libros`);
  const nav = createElement("div", "shelf-nav");
  nav.append(createArrow(-1, "Ver libros anteriores", "‹"), createArrow(1, "Ver más libros", "›"));
  head.append(title, count, nav);

  const track = createElement("div", "track");
  books.forEach((book, index) => {
    const delay = shelfIndex * 120 + Math.min(index, 14) * 45;
    track.append(createBook(book, animate ? delay : null));
  });

  const board = createElement("div", "board");
  board.setAttribute("aria-hidden", "true");

  shelf.append(head, track, board);
  return shelf;
}

function createArrow(direction, label, symbol) {
  const arrow = createElement("button", "shelf-arrow", symbol);
  arrow.type = "button";
  arrow.dataset.direction = direction;
  arrow.setAttribute("aria-label", label);
  return arrow;
}

function createBook(book, delay) {
  const button = createElement("button", "book");
  button.type = "button";
  button.dataset.id = book.id;
  button.setAttribute("aria-label", `${book.title}, de ${book.author}`);
  button.style.setProperty("--h", `${170 + (hashCode(book.id) % 4) * 8}px`);
  button.style.setProperty("--color", book.color);
  if (delay !== null && !reducedMotion.matches) {
    button.classList.add("drop");
    button.style.setProperty("--delay", `${delay}ms`);
  }
  if (book.id === state.selectedId) button.classList.add("on");

  button.append(createElement("span", "spine", book.title));
  appendCover(button, coverOf(book));
  return button;
}

/** Añade la portada; si no carga, se queda el lomo de color con el título. */
function appendCover(container, src, { lazy = true } = {}) {
  if (!src) return;
  const img = new Image();
  img.alt = "";
  img.loading = lazy ? "lazy" : "eager";
  img.decoding = "async";
  img.draggable = false;
  img.addEventListener("error", () => {
    img.remove();
    container.classList.remove("has-cover");
  });
  img.src = src;
  container.classList.add("has-cover");
  container.append(img);
}

function updateArrows(track) {
  const shelf = track.closest(".shelf");
  const maxScroll = track.scrollWidth - track.clientWidth;
  shelf.querySelector('[data-direction="-1"]').disabled = track.scrollLeft <= 1;
  shelf.querySelector('[data-direction="1"]').disabled = track.scrollLeft >= maxScroll - 1;
}

function openBookcase() {
  if (state.opened) return;
  state.opened = true;
  dom.bookcase.classList.add("open");
  dom.shelves.inert = false;
  render({ animate: true });
}

/* ---------- Ficha del libro ---------- */

function openBook(id) {
  const book = findBook(id);
  if (!book) return;
  state.selectedId = id;
  for (const element of dom.shelves.querySelectorAll(".book")) {
    element.classList.toggle("on", element.dataset.id === id);
  }
  fillDialog(book);
  if (!dom.dialog.open) dom.dialog.showModal();
}

function fillDialog(book) {
  const detail = createElement("article", "detail");

  const cover = createElement("figure", "detail-cover");
  cover.style.setProperty("--color", book.color);
  cover.append(createElement("span", "spine", book.title));
  appendCover(cover, coverOf(book), { lazy: false });
  const coverImage = cover.querySelector("img");
  if (coverImage) coverImage.alt = `Portada de ${book.title}`;

  const info = createElement("div", "detail-info");
  const title = createElement("h2", null, book.title);
  title.id = "dialog-title";
  info.append(title, createElement("p", "detail-author", book.author));

  const chips = createElement("ul", "chips");
  chips.append(createElement("li", "chip", book.genre));
  if (book.status) chips.append(createElement("li", "chip", STATUS_LABELS[book.status] || book.status));
  info.append(chips);

  if (book.rating) {
    const stars = Math.max(0, Math.min(5, Math.round(book.rating)));
    const rating = createElement("p", "rating", "★".repeat(stars) + "☆".repeat(5 - stars));
    rating.setAttribute("aria-label", `Mi nota: ${stars} de 5`);
    info.append(rating);
  }
  if (book.opinion) info.append(createElement("blockquote", "opinion", book.opinion));
  if (book.custom) info.append(createElement("p", "detail-note", "Añadido desde este navegador."));
  if (EDIT_MODE) info.append(createEditActions(book));

  detail.append(cover, info);
  dom.dialogBody.replaceChildren(detail);
}

function createEditActions(book) {
  const actions = createElement("div", "detail-actions");

  const fileInput = createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";
  fileInput.hidden = true;
  fileInput.addEventListener("change", () => {
    if (fileInput.files[0]) setCoverFromFile(book, fileInput.files[0]);
  });
  const coverButton = createElement("button", "btn btn-ghost", coverOf(book) ? "Cambiar portada" : "Poner portada");
  coverButton.type = "button";
  coverButton.addEventListener("click", () => fileInput.click());
  actions.append(coverButton, fileInput);

  if (state.storedCovers[book.id]) {
    const resetButton = createElement("button", "btn btn-ghost", "Quitar portada guardada");
    resetButton.type = "button";
    resetButton.addEventListener("click", () => {
      delete state.storedCovers[book.id];
      saveCovers();
      refreshAfterEdit(book.id);
    });
    actions.append(resetButton);
  }

  if (book.custom) {
    const removeButton = createElement("button", "btn btn-ghost", "Quitar de la estantería");
    removeButton.type = "button";
    removeButton.addEventListener("click", () => {
      state.customBooks = state.customBooks.filter((item) => item.id !== book.id);
      delete state.storedCovers[book.id];
      saveCustomBooks();
      saveCovers();
      dom.dialog.close();
      render();
      updateGenreOptions();
      setEditorStatus(`«${book.title}» se ha quitado de la estantería.`);
    });
    actions.append(removeButton);
  }
  return actions;
}

function refreshAfterEdit(id) {
  render();
  const book = findBook(id);
  if (book && dom.dialog.open) fillDialog(book);
}

/** Reduce la imagen a COVER_WIDTH px de ancho y la guarda como JPEG en localStorage. */
function setCoverFromFile(book, file) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const image = new Image();
    image.addEventListener("load", () => {
      const scale = Math.min(1, COVER_WIDTH / image.width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      state.storedCovers[book.id] = canvas.toDataURL("image/jpeg", 0.82);
      if (!saveCovers()) {
        delete state.storedCovers[book.id];
        setEditorStatus("No hay espacio para guardar más portadas en este navegador.");
        return;
      }
      refreshAfterEdit(book.id);
    });
    image.src = reader.result;
  });
  reader.readAsDataURL(file);
}

/* ---------- Interacción con las baldas ---------- */

const drag = { track: null, startX: 0, startScroll: 0, moved: false };

function setupShelfInteractions() {
  dom.shelves.addEventListener("click", (event) => {
    const arrow = event.target.closest(".shelf-arrow");
    if (arrow) {
      const track = arrow.closest(".shelf").querySelector(".track");
      track.scrollBy({ left: Number(arrow.dataset.direction) * track.clientWidth * 0.8, behavior: "smooth" });
      return;
    }
    const book = event.target.closest(".book");
    if (book && !drag.moved) openBook(book.dataset.id);
  });

  dom.shelves.addEventListener("keydown", (event) => {
    const book = event.target.closest(".book");
    if (!book) return;
    const books = [...book.parentElement.children];
    const index = books.indexOf(book);
    const targets = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: books.length - 1 };
    if (!(event.key in targets)) return;
    const next = books[targets[event.key]];
    if (next) {
      event.preventDefault();
      next.focus();
      next.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", inline: "nearest", block: "nearest" });
    }
  });

  // El evento scroll no burbujea: se escucha en fase de captura.
  dom.shelves.addEventListener("scroll", (event) => {
    if (event.target.classList?.contains("track")) updateArrows(event.target);
  }, true);

  // Arrastrar con el ratón para deslizar (en táctil ya lo hace el navegador).
  dom.shelves.addEventListener("pointerdown", (event) => {
    const track = event.target.closest(".track");
    if (!track || event.pointerType !== "mouse" || event.button !== 0) return;
    Object.assign(drag, { track, startX: event.clientX, startScroll: track.scrollLeft, moved: false });
  });
  window.addEventListener("pointermove", (event) => {
    if (!drag.track) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 5) {
      drag.moved = true;
      drag.track.classList.add("dragging");
    }
    if (drag.moved) drag.track.scrollLeft = drag.startScroll - distance;
  });
  window.addEventListener("pointerup", () => {
    if (!drag.track) return;
    drag.track.classList.remove("dragging");
    drag.track = null;
    // El click llega justo después del pointerup: se ignora si hubo arrastre.
    setTimeout(() => { drag.moved = false; }, 0);
  });

  window.addEventListener("resize", () => {
    for (const track of dom.shelves.querySelectorAll(".track")) updateArrows(track);
  });
}

/* ---------- Barra de herramientas ---------- */

function updateGenreOptions() {
  const genres = genresOf(allBooks());
  if (state.genre && !genres.includes(state.genre)) state.genre = "";
  const options = genres.map((genre) => {
    const option = createElement("option", null, genre);
    option.value = genre;
    return option;
  });
  const all = createElement("option", null, "Todos");
  all.value = "";
  dom.genre.replaceChildren(all, ...options);
  dom.genre.value = state.genre;
  dom.genreList.replaceChildren(...genres.map((genre) => {
    const option = createElement("option");
    option.value = genre;
    return option;
  }));
}

function setupToolbar() {
  dom.search.addEventListener("input", () => {
    state.query = dom.search.value;
    openBookcase();
    render();
  });
  dom.genre.addEventListener("change", () => {
    state.genre = dom.genre.value;
    openBookcase();
    render();
  });
  dom.sort.addEventListener("change", () => {
    state.sort = dom.sort.value;
    openBookcase();
    render();
  });
  dom.openButton.addEventListener("click", openBookcase);

  dom.dialog.addEventListener("close", () => {
    const id = state.selectedId;
    state.selectedId = null;
    for (const element of dom.shelves.querySelectorAll(".book.on")) element.classList.remove("on");
    const book = id && dom.shelves.querySelector(`.book[data-id="${CSS.escape(id)}"]`);
    if (book) book.focus({ preventScroll: true });
  });
  // Cerrar al pulsar fuera de la ficha.
  dom.dialog.addEventListener("click", (event) => {
    if (event.target === dom.dialog) dom.dialog.close();
  });
}

/* ---------- Modo edición ---------- */

function setEditorStatus(message) {
  dom.editorStatus.textContent = message;
}

function setupEditor() {
  dom.editor.hidden = false;

  dom.addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const field = (id) => document.getElementById(id).value.trim();
    const book = createCustomBook(field("new-title"), field("new-author"), field("new-genre"), document.getElementById("new-color").value);
    state.customBooks.push(book);
    if (!saveCustomBooks()) setEditorStatus("No se pudo guardar en este navegador; el libro desaparecerá al recargar.");
    dom.addForm.reset();
    updateGenreOptions();
    openBookcase();
    render();
    openBook(book.id);
  });

  dom.findCovers.addEventListener("click", findMissingCovers);
  dom.exportButton.addEventListener("click", exportCatalog);
}

/** Busca en Open Library las portadas de los libros que no tienen. */
async function findMissingCovers() {
  const missing = allBooks().filter((book) => !coverOf(book));
  if (!missing.length) {
    setEditorStatus("Todos los libros tienen ya portada.");
    return;
  }

  dom.findCovers.disabled = true;
  let found = 0;
  let notFound = 0;
  let failed = 0;

  for (const [index, book] of missing.entries()) {
    setEditorStatus(`Buscando ${index + 1} de ${missing.length}: ${book.title}…`);
    try {
      const url = new URL("https://openlibrary.org/search.json");
      url.search = new URLSearchParams({
        title: book.title,
        author: book.author.split(",")[0],
        limit: "5",
        fields: "cover_i",
      });
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Open Library respondió ${response.status}`);
      const data = await response.json();
      const match = data.docs?.find((doc) => doc.cover_i);
      if (match) {
        state.storedCovers[book.id] = `https://covers.openlibrary.org/b/id/${match.cover_i}-M.jpg`;
        saveCovers();
        found++;
        render();
      } else {
        notFound++;
      }
    } catch (error) {
      failed++;
      console.error(`No se pudo buscar la portada de «${book.title}»:`, error);
    }
  }

  dom.findCovers.disabled = false;
  const parts = [`${found} portadas encontradas`];
  if (notFound) parts.push(`${notFound} sin resultados`);
  if (failed) parts.push(`${failed} búsquedas fallidas (revisa la conexión)`);
  setEditorStatus(`${parts.join(", ")}. Comprueba que sean las correctas: Open Library puede devolver otra edición.`);
}

/** Descarga un data/books.js con el catálogo actual, cambios de este navegador incluidos. */
function exportCatalog() {
  const usedIds = new Set(BOOKS.map((book) => book.id));
  const imagesToSave = [];

  const entries = allBooks().map((book) => {
    let id = book.id;
    if (book.custom) {
      id = slugify(book.title) || "libro";
      for (let n = 2; usedIds.has(id); n++) id = `${slugify(book.title)}-${n}`;
      usedIds.add(id);
    }
    let cover = coverOf(book);
    if (cover && cover.startsWith("data:")) {
      imagesToSave.push({ name: `${id}.jpg`, data: cover });
      cover = `img/${id}.jpg`;
    }
    const fields = { id, title: book.title, author: book.author, genre: book.genre, color: book.color };
    if (cover) fields.cover = cover;
    for (const key of ["rating", "status", "opinion"]) if (book[key]) fields[key] = book[key];
    const body = Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join(", ");
    return `  { ${body} },`;
  });

  const date = new Date().toLocaleDateString("es-ES");
  const file = `/*\n * Catálogo de la librería (exportado desde el modo edición el ${date}).\n * Campos: id, title, author, genre, color y, opcionales, cover, rating (1-5),\n * status ("leído", "leyendo", "pendiente") y opinion.\n */\nconst BOOKS = [\n${entries.join("\n")}\n];\n`;
  download("books.js", URL.createObjectURL(new Blob([file], { type: "text/javascript" })), true);
  for (const image of imagesToSave) download(image.name, image.data);

  setEditorStatus(imagesToSave.length
    ? `Catálogo exportado. Guarda también las ${imagesToSave.length} imágenes descargadas en la carpeta img/.`
    : "Catálogo exportado: sustituye data/books.js por el archivo descargado.");
}

function download(filename, href, revoke = false) {
  const link = createElement("a");
  link.href = href;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  if (revoke) setTimeout(() => URL.revokeObjectURL(href), 1000);
}

/* ---------- Inicio ---------- */

loadState();
updateGenreOptions();
setupToolbar();
setupShelfInteractions();
if (EDIT_MODE) setupEditor();
render();

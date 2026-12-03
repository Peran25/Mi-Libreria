# 📚 Mi Librería

Mi colección personal de libros en una estantería virtual interactiva, hecha con HTML, CSS y JavaScript sin librerías ni frameworks.

🔗 **Demo:** https://peran25.github.io/Mi-Libreria/

![Vista de la estantería abierta](assets/preview.jpg)

## ✨ Características

- **Estantería animada:** las puertas se abren y los libros caen en su balda.
- **Una balda por género:** novela, filosofía, ensayo, historia, memorias, desarrollo personal y poesía.
- **Búsqueda** por título o autor, **filtro** por género y **orden** por título o autor.
- **Ficha de cada libro** con portada, autor y género, y opcionalmente nota, estado de lectura y opinión.
- **Navegación cómoda:** arrastre con el ratón, deslizamiento táctil, flechas en cada balda y teclado (← → Inicio Fin).
- **Accesible:** botones reales, etiquetas para lectores de pantalla, foco visible y respeto a `prefers-reduced-motion`.
- **Ligera:** portadas optimizadas a 300 px de ancho, cargadas solo cuando hacen falta.
- **Modo edición** (`?editar`) para añadir libros y portadas desde el navegador y exportar el catálogo.

## 🛠️ Tecnologías

HTML5 · CSS3 · JavaScript (ES2020) · Git · GitHub Pages

## 📁 Estructura

```
├── index.html        Estructura de la página
├── css/styles.css    Estilos
├── js/app.js         Lógica de la estantería
├── data/books.js     Catálogo de libros
├── img/              Portadas (nombre = id del libro)
└── assets/           Imagen de vista previa
```

## 📖 Añadir un libro

Añade una línea a `data/books.js`:

```js
{ id: "el-principito", title: "El principito", author: "Antoine de Saint-Exupéry", genre: "Novela", color: "#2f4858", cover: "img/el-principito.jpg", rating: 5, status: "leído", opinion: "Lo esencial es invisible a los ojos." },
```

- `id`: el título en minúsculas, sin tildes y con guiones.
- `cover`: opcional. Guarda la imagen en `img/` con el mismo nombre que el `id`. Sin portada se muestra un lomo del color elegido.
- `rating` (1-5), `status` (`"leído"`, `"leyendo"`, `"pendiente"`) y `opinion` son opcionales y aparecen en la ficha.

### Con el modo edición

1. Abre la web con `?editar` al final de la URL, por ejemplo `index.html?editar`.
2. Añade libros, pon portadas o pulsa «Buscar portadas que faltan» (usa [Open Library](https://openlibrary.org)).
3. Pulsa «Exportar catálogo» y sustituye `data/books.js` por el archivo descargado. Si has subido portadas desde tu equipo, guarda también las imágenes descargadas en `img/`.

Los cambios del modo edición solo se guardan en tu navegador hasta que los exportas.

## 🚀 Uso en local

```bash
git clone https://github.com/Peran25/Mi-Libreria.git
cd Mi-Libreria
```

Abre `index.html` en el navegador. No hace falta instalar nada ni levantar un servidor.

## 🎯 Objetivo

Crear una biblioteca personal digital para organizar y consultar mis libros de forma visual, y practicar desarrollo web con HTML, CSS y JavaScript: diseño, animaciones, accesibilidad y estructura de un proyecto real.

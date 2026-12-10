/*
 * Catálogo de la librería.
 *
 * Campos de cada libro:
 *   id       identificador único (título en minúsculas y con guiones)
 *   title    título
 *   author   autor o autores
 *   genre    género: decide en qué balda aparece
 *   color    color del lomo cuando no hay portada
 *   cover    (opcional) ruta de la portada, p. ej. "img/1984.jpg"
 *   rating   (opcional) nota de 1 a 5
 *   status   (opcional) "leído", "leyendo" o "pendiente"
 *   opinion  (opcional) una frase o cita que quieras destacar
 *
 * Para añadir un libro: copia una línea, cambia los datos y, si tiene
 * portada, guarda la imagen en img/ con el mismo nombre que el id.
 */
const BOOKS = [
  { id: "supervivencia-de-un-geo", title: "Supervivencia de un GEO", author: "Miguel Jarque", genre: "Biografías y memorias", color: "#8c2f39", cover: "img/supervivencia-de-un-geo.jpg" },
  { id: "este-es-tu-momento", title: "Este es tu momento", author: "Javier Iriondo", genre: "Desarrollo personal", color: "#c9a227", cover: "img/este-es-tu-momento.jpg" },
  { id: "esa-vocecita-de-tu-cabeza", title: "Esa vocecita de tu cabeza", author: "Mo Gawdat", genre: "Desarrollo personal", color: "#c9a227", cover: "img/esa-vocecita-de-tu-cabeza.jpg" },
  { id: "buscadores-de-suerte", title: "Buscadores de suerte", author: "Nuria Pérez", genre: "Desarrollo personal", color: "#2f4858", cover: "img/buscadores-de-suerte.jpg" },
  { id: "habitos-atomicos", title: "Hábitos atómicos", author: "James Clear", genre: "Desarrollo personal", color: "#6a4c93", cover: "img/habitos-atomicos.jpg" },
  { id: "meditaciones", title: "Meditaciones", author: "Marco Aurelio", genre: "Filosofía", color: "#7a5230" },
  { id: "el-libro-negro-de-las-horas", title: "El libro negro de las horas", author: "Eva García Sáenz de Urturi", genre: "Novela", color: "#3d405b" },
  { id: "el-italiano", title: "El italiano", author: "Arturo Pérez-Reverte", genre: "Novela", color: "#9c2c5a" },
  { id: "el-septimo-circulo-del-infierno", title: "El séptimo círculo del infierno", author: "Santiago Posteguillo", genre: "Ensayo", color: "#1d3557" },
  { id: "nos-vemos-en-esta-vida-o-en-la-otra", title: "Nos vemos en esta vida o en la otra", author: "Javier Iriondo", genre: "Desarrollo personal", color: "#c9a227", cover: "img/nos-vemos-en-esta-vida-o-en-la-otra.jpg" },
  { id: "confianza", title: "Confianza", author: "Martin Meadows", genre: "Desarrollo personal", color: "#b5651d", cover: "img/confianza.jpg" },
  { id: "determinacion", title: "Determinación", author: "Martin Meadows", genre: "Desarrollo personal", color: "#b5651d", cover: "img/determinacion.jpg" },
  { id: "autodisciplina", title: "Autodisciplina", author: "Martin Meadows", genre: "Desarrollo personal", color: "#b5651d" },
  { id: "como-construir-la-autodisciplina", title: "Cómo construir la autodisciplina", author: "Martin Meadows", genre: "Desarrollo personal", color: "#b5651d" },
  { id: "el-monje-que-vendio-su-ferrari", title: "El monje que vendió su Ferrari", author: "Robin Sharma", genre: "Desarrollo personal", color: "#4a5759", cover: "img/el-monje-que-vendio-su-ferrari.jpg" },
  { id: "el-precio-de-no-ser-tu", title: "El precio de no ser tú", author: "Pablo André Hodel", genre: "Desarrollo personal", color: "#6b705c", cover: "img/el-precio-de-no-ser-tu.jpg" },
  { id: "la-ley-de-la-atraccion", title: "La ley de la atracción", author: "Esther y Jerry Hicks", genre: "Desarrollo personal", color: "#b5651d", cover: "img/la-ley-de-la-atraccion.jpg" },
  { id: "al-otro-lado-de-la-cabina", title: "Al otro lado de la cabina", author: "DJ Nano", genre: "Biografías y memorias", color: "#2f4858" },
  { id: "revolucion", title: "Revolución", author: "Arturo Pérez-Reverte", genre: "Novela", color: "#9c2c5a" },
  { id: "la-genealogia-de-la-moral", title: "La genealogía de la moral", author: "Friedrich Nietzsche", genre: "Filosofía", color: "#8c2f39", cover: "img/la-genealogia-de-la-moral.jpg" },
  { id: "mas-alla-del-bien-y-del-mal", title: "Más allá del bien y del mal", author: "Friedrich Nietzsche", genre: "Filosofía", color: "#8c2f39" },
  { id: "deportados-y-olvidados", title: "Deportados y olvidados", author: "Diego Martínez López, Gutmaro Gómez Bravo", genre: "Historia", color: "#c9a227", cover: "img/deportados-y-olvidados.jpg" },
  { id: "memorias-de-un-exnazi", title: "Memorias de un exnazi", author: "David Saavedra", genre: "Biografías y memorias", color: "#2f4858" },
  { id: "el-superviviente-de-auschwitz", title: "El superviviente de Auschwitz", author: "Josef Lewkowicz, Michael Calvin", genre: "Biografías y memorias", color: "#6a4c93", cover: "img/el-superviviente-de-auschwitz.jpg" },
  { id: "el-triunfo-de-la-estupidez", title: "El triunfo de la estupidez", author: "Jano García", genre: "Ensayo", color: "#7a5230" },
  { id: "la-bibliotecaria-de-auschwitz", title: "La bibliotecaria de Auschwitz", author: "Antonio Iturbe", genre: "Novela", color: "#3d405b" },
  { id: "la-ladrona-de-libros", title: "La ladrona de libros", author: "Markus Zusak", genre: "Novela", color: "#2a7f62", cover: "img/la-ladrona-de-libros.jpg" },
  { id: "el-hombre-en-busca-de-sentido", title: "El hombre en busca de sentido", author: "Viktor Frankl", genre: "Biografías y memorias", color: "#a63d2f", cover: "img/el-hombre-en-busca-de-sentido.jpg" },
  { id: "la-inestabilidad-politica-y-el-declive-espanol", title: "La inestabilidad política y el declive español", author: "José Antonio Primo de Rivera", genre: "Ensayo", color: "#5b8e7d" },
  { id: "todas-las-piezas-rotas", title: "Todas las piezas rotas", author: "John Boyne", genre: "Novela", color: "#9c2c5a", cover: "img/todas-las-piezas-rotas.jpg" },
  { id: "diario-de-ana-frank", title: "Diario de Ana Frank", author: "Ana Frank", genre: "Biografías y memorias", color: "#1d3557" },
  { id: "un-saco-de-canicas", title: "Un saco de canicas", author: "Joseph Joffo", genre: "Biografías y memorias", color: "#b5651d", cover: "img/un-saco-de-canicas.jpg" },
  { id: "secretos-del-tercer-reich", title: "Secretos del Tercer Reich", author: "Guido Knopp", genre: "Historia", color: "#4a5759" },
  { id: "las-ss", title: "Las SS", author: "Robert Lewis Koehl", genre: "Historia", color: "#6b705c", cover: "img/las-ss.jpg" },
  { id: "piloto-de-stukas", title: "Piloto de Stukas", author: "Hans-Ulrich Rudel", genre: "Biografías y memorias", color: "#8c2f39", cover: "img/piloto-de-stukas.jpg" },
  { id: "autoridad-ilegitima", title: "Autoridad ilegítima", author: "Noam Chomsky", genre: "Ensayo", color: "#c9a227", cover: "img/autoridad-ilegitima.jpg" },
  { id: "dignidad-humana-y-justicia-social", title: "Dignidad humana y justicia social", author: "José Antonio Primo de Rivera", genre: "Ensayo", color: "#2f4858", cover: "img/dignidad-humana-y-justicia-social.jpg" },
  { id: "1984", title: "1984", author: "George Orwell", genre: "Novela", color: "#6a4c93", cover: "img/1984.jpg" },
  { id: "el-largo-camino-de-la-esperanza", title: "El largo camino de la esperanza", author: "Alex Simmons", genre: "Novela", color: "#7a5230" },
  { id: "tienes-que-morir", title: "Tienes que morir", author: "Lucky Marty", genre: "Novela", color: "#3d405b" },
  { id: "la-patrulla-de-sinai", title: "La patrulla de Sinaí", author: "Alex Simmons", genre: "Novela", color: "#7a5230" },
  { id: "encontrar-un-hogar", title: "Encontrar un hogar", author: "René Ponte", genre: "Novela", color: "#2a7f62" },
  { id: "las-mejores-personas-de-jersey", title: "Las mejores personas de Jersey", author: "Arcadio Rodríguez", genre: "Novela", color: "#a63d2f" },
  { id: "el-extranjero", title: "El extranjero", author: "Albert Camus", genre: "Novela", color: "#5b8e7d", cover: "img/el-extranjero.jpg" },
  { id: "averno", title: "Averno", author: "Louise Glück", genre: "Poesía", color: "#9c2c5a", cover: "img/averno.jpg" },
  { id: "el-arte-de-amar", title: "El arte de amar", author: "Erich Fromm", genre: "Filosofía", color: "#1d3557", cover: "img/el-arte-de-amar.jpg" },
  { id: "metafisica-de-los-tubos", title: "Metafísica de los tubos", author: "Amélie Nothomb", genre: "Novela", color: "#b5651d", cover: "img/metafisica-de-los-tubos.jpg" },
  { id: "al-amigo-que-no-me-salvo-la-vida", title: "Al amigo que no me salvó la vida", author: "Hervé Guibert", genre: "Novela", color: "#5b8e7d", cover: "img/al-amigo-que-no-me-salvo-la-vida.jpg" },
  { id: "el-mito-de-sisifo", title: "El mito de Sísifo", author: "Albert Camus", genre: "Filosofía", color: "#6a4c93" },
  { id: "un-mundo-feliz", title: "Un mundo feliz", author: "Aldous Huxley", genre: "Novela", color: "#2a7f62" },
  { id: "el-lobo-estepario", title: "El lobo estepario", author: "Hermann Hesse", genre: "Novela", color: "#4a5759", cover: "img/el-lobo-estepario.jpg" },
  { id: "metamorfosis", title: "Metamorfosis", author: "Franz Kafka", genre: "Novela", color: "#6b705c" },
  { id: "los-hermanos-karamazov", title: "Los hermanos Karamazov", author: "Fiódor Dostoievski", genre: "Novela", color: "#8c2f39" },
  { id: "trafalgar", title: "Trafalgar", author: "Benito Pérez Galdós", genre: "Novela", color: "#2f4858" },
  { id: "la-clase-de-griego", title: "La clase de griego", author: "Han Kang", genre: "Novela", color: "#9c2c5a", cover: "img/la-clase-de-griego.jpg" },
  { id: "el-proceso", title: "El proceso", author: "Franz Kafka", genre: "Novela", color: "#7a5230", cover: "img/el-proceso.jpg" },
  { id: "demian", title: "Demian", author: "Hermann Hesse", genre: "Novela", color: "#3d405b" },
  { id: "el-castillo", title: "El castillo", author: "Franz Kafka", genre: "Novela", color: "#5b8e7d" },
  { id: "la-campana-de-cristal", title: "La campana de cristal", author: "Sylvia Plath", genre: "Novela", color: "#c9a227", cover: "img/la-campana-de-cristal.jpg" },
  { id: "la-muerte-de-ivan-illich", title: "La muerte de Iván Illich", author: "León Tolstói", genre: "Novela", color: "#b5651d", cover: "img/la-muerte-de-ivan-illich.jpg" },
  { id: "noches-blancas", title: "Noches blancas", author: "Fiódor Dostoievski", genre: "Novela", color: "#1d3557" },
  { id: "rebelion-en-la-granja", title: "Rebelión en la granja", author: "George Orwell", genre: "Novela", color: "#a63d2f" },
  { id: "crimen-y-castigo", title: "Crimen y castigo", author: "Fiódor Dostoievski", genre: "Novela", color: "#4a5759" },
  { id: "el-arte-de-tener-razon", title: "El arte de tener razón", author: "Arthur Schopenhauer", genre: "Filosofía", color: "#7a5230", cover: "https://covers.openlibrary.org/b/id/3359538-M.jpg" },
  { id: "orgullo-y-prejuicio", title: "Orgullo y prejuicio", author: "Jane Austen", genre: "Novela", color: "#9c2c5a", cover: "https://covers.openlibrary.org/b/id/8566990-M.jpg" },
  { id: "la-carretera", title: "La carretera", author: "Cormac McCarthy", genre: "Novela", color: "#4a5759", cover: "https://covers.openlibrary.org/b/id/198120-M.jpg" },
  { id: "el-amor-las-mujeres-y-la-vida", title: "El amor, las mujeres y la vida", author: "Mario Benedetti", genre: "Poesía", color: "#b5651d", cover: "https://covers.openlibrary.org/b/id/5310166-M.jpg" },
  { id: "el-viejo-y-el-mar", title: "El viejo y el mar", author: "Ernest Hemingway", genre: "Novela", color: "#2a7f62", cover: "https://covers.openlibrary.org/b/id/14289984-M.jpg" },
  { id: "siddhartha", title: "Siddhartha", author: "Hermann Hesse", genre: "Novela", color: "#6a4c93", cover: "https://covers.openlibrary.org/b/id/6562535-M.jpg" },
  { id: "la-peste", title: "La peste", author: "Albert Camus", genre: "Novela", color: "#5b8e7d", cover: "https://covers.openlibrary.org/b/id/13151272-M.jpg" },
  { id: "el-idiota", title: "El idiota", author: "Fiódor Dostoievski", genre: "Novela", color: "#8c2f39", cover: "https://covers.openlibrary.org/b/id/10540215-M.jpg" },
  { id: "el-jugador", title: "El jugador", author: "Fiódor Dostoievski", genre: "Novela", color: "#1d3557", cover: "https://covers.openlibrary.org/b/id/10486495-M.jpg" },
  { id: "el-parque", title: "El parque", author: "Julio Rubio Gómez", genre: "Novela", color: "#2a7f62", cover: "img/el-parque.jpg" },
  { id: "el-tunel", title: "El túnel", author: "Ernesto Sabato", genre: "Novela", color: "#7a5230" },
  { id: "la-tregua", title: "La tregua", author: "Mario Benedetti", genre: "Novela", color: "#5b8e7d", cover: "img/la-tregua.jpg" },
  { id: "la-senora-dalloway", title: "La señora Dalloway", author: "Virginia Woolf", genre: "Novela", color: "#9c2c5a", cover: "img/la-senora-dalloway.jpg" },
  { id: "memorias-del-subsuelo", title: "Memorias del subsuelo", author: "Fiódor Dostoievski", genre: "Novela", color: "#1d3557", cover: "img/memorias-del-subsuelo.jpg" },
];

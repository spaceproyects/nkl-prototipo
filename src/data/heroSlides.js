import pantaloneta from "../assets/optimized-images/Hombres/pantaloneta-jean-amiri.jpg"
import gorra from "../assets/optimized-images/Accesorios/GORRA_PLANA1.jpeg"
import body from "../assets/optimized-images/Mujeres/body-negro-espalda.jpg"

// Diapositivas del banner principal.
// Para agregar una nueva: copia un bloque, cambia la imagen y los textos,
// y en "href" pon a dónde debe llevar el botón (una categoría, una
// subcategoría, o "/#catalogo" para el catálogo completo).
export const slides = [
  {
    image: pantaloneta,
    badge: "Nueva colección",
    title: "Tu regla,",
    highlight: "tu estilo.",
    cta: "Ver catálogo",
    href: "/#catalogo",
  },
  {
    image: gorra,
    badge: "Accesorios",
    title: "Gorras que",
    highlight: "hablan por ti.",
    cta: "Ver gorras",
    href: "/?categoria=Accesorios&subcategoria=Gorras#catalogo",
  },
  {
    image: body,
    badge: "Mujer",
    title: "Nueva colección",
    highlight: "para ella.",
    cta: "Ver mujer",
    href: "/?categoria=Mujer#catalogo",
  },
]
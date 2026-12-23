// Decide de dónde sale cada foto. En la hoja, la columna "imagen" puede tener:
//  - un enlace completo (https://...): se usa tal cual;
//  - el nombre de un archivo con extensión: se busca primero en
//    src/assets/optimized-images y, si no está ahí, en Cloudinary;
//  - el «Public ID» de Cloudinary sin extensión: se pide tal cual a Cloudinary.
import { CLOUDINARY_CLOUD, PREFER_CLOUDINARY } from "./config"

const found = import.meta.glob("../assets/optimized-images/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}", {
  eager: true,
  import: "default",
})

// Índice por nombre de archivo (sin importar en qué subcarpeta esté)
const byName = {}
const byNameLower = {}
for (const [path, url] of Object.entries(found)) {
  const name = path.split("/").pop()
  byName[name] = url
  byNameLower[name.toLowerCase()] = url
}

// "BARREL talla_13.jpg" -> "barrel-talla-13"
// Es el mismo nombre que genera el script preparar-fotos.ps1, y el que debe
// tener la foto en Cloudinary.
// Si el nombre ya viene limpio (solo minúsculas, números y guiones), se deja
// EXACTAMENTE como está, para que coincida con el archivo subido a Cloudinary.
export function cleanPhotoName(value) {
  const base = String(value || "").trim().replace(/\.[a-z0-9]+$/i, "")
  if (/^[a-z0-9-]+(?:\.\d+)?$/.test(base)) return base
  return base
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace("pperfume", "perfume")
}

const hasExtension = (v) => /\.(jpe?g|png|webp|gif|avif|heic)$/i.test(v)

// Con extensión ("Gorra Roja.jpg") se pide el nombre limpio ("gorra-roja").
// Sin extensión ("Gorra_Roja_x7k2p") es el «Public ID» que muestra Cloudinary
// y se usa exactamente como está escrito.
export function cloudinaryUrl(value, width = 900) {
  const v = String(value || "").trim()
  const id = hasExtension(v) ? cleanPhotoName(v) : v.split("/").map(encodeURIComponent).join("/")
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/image/upload/f_auto,q_auto,w_${width}/${id}`
}

export function resolveImage(value) {
  const v = (value || "").trim()
  if (!v) return undefined
  if (/^https?:\/\//i.test(v)) return v
  const local = byName[v] ?? byNameLower[v.toLowerCase()]
  if (local && !PREFER_CLOUDINARY) return local
  return cloudinaryUrl(v)
}
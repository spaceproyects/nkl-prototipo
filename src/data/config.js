// Datos del negocio. Aquí se editan el WhatsApp y los medios de pago.
export const STORE = {
  name: "NKL",
  // Formato internacional sin "+" ni espacios: 57 + número.
  // CONFIRMAR con Nicolás que este es el WhatsApp donde recibe pedidos.
  whatsapp: "573181703367",
}

export const PAYMENT_METHODS = [
  { id: "nequi", name: "Nequi", detail: "Número 3181703367" },
  { id: "breb", name: "Bre-B", detail: "Llave 1065443060" },
  // PENDIENTE: número y tipo de cuenta de Davivienda (pedir a Nicolás).
  // Mientras tanto, el cliente ve que los datos le llegan por WhatsApp.
  { id: "davivienda", name: "Davivienda", detail: "Te enviamos los datos de la cuenta por WhatsApp" },
]

// Enlace del catálogo publicado desde Google Sheets (formato CSV).
// Si algún día se publica de nuevo la hoja y cambia el enlace, se cambia aquí.
export const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTDf-zj7UPvJgxQKjOgLVmQGw54zvf_UQBUgtKFXZiav3n7nBM5YMnho79PIyJrWm9VyAeol71wDMbp/pub?gid=501100627&single=true&output=csv"

// Fotos en Cloudinary. El "cloud name" es el nombre de la cuenta de fotos.
export const CLOUDINARY_CLOUD = "jblgkfxe"

// false = mientras una foto esté dentro del proyecto (src/assets/images), se
//         usa esa; si no está, se busca en Cloudinary.
// true  = se usa SIEMPRE Cloudinary (para comprobar que todo funciona antes
//         de borrar las fotos locales).
export const PREFER_CLOUDINARY = false
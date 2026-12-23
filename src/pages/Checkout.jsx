import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import FAQLink from "../components/FAQLink"
import { useProducts } from "../context/ProductsContext"
import { useCart } from "../context/CartContext"
import { STORE, PAYMENT_METHODS } from "../data/config"
import { COLOMBIA } from "../data/colombia"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { formatSize } from "../data/formatSize"

const formatPrice = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n)

const inputClass =
  "w-full rounded-xl border border-neutral-600 bg-neutral-900 px-4 py-3 text-base text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"

const EMAIL_PATTERN =
  /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?\.)+[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])$/i

// Orden en que aparecen los campos en el formulario (para llevar al primer error).
const FIELD_ORDER = ["name", "phone", "email", "department", "city", "address", "terms"]

function isValidColombianPhone(value) {
  const digits = value.replace(/\D/g, "").replace(/^57(?=3\d{9}$)/, "")
  return /^3\d{9}$/.test(digits)
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-neutral-200">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  )
}

function buildMessage(detailed, total, form, payment) {
  const lines = detailed.map((item, index) => {
    const description = item.product.description ? ` (${item.product.description})` : ""
    const options = item.product.subcategory === "Lociones"
      ? ` - Presentación ${item.size}`
      : ` - Talla ${formatSize(item.size)}, ${item.color}`

    // Si tiene descuento se aclara, para que la tienda reconozca el precio.
    const discount = item.product.compareAtPrice > item.product.price
      ? ` (con ${item.product.discountPercent}% de descuento, antes ${formatPrice(item.product.compareAtPrice * item.quantity)})`
      : ""

    return `${index + 1}. ${item.product.name}${description}${options} x${item.quantity} - ${formatPrice(
      item.product.price * item.quantity
    )}${discount}`
  })

  return [
    `Hola ${STORE.name}, quiero hacer este pedido:`,
    "",
    ...lines,
    "",
    `Total productos: ${formatPrice(total)} (sin envío)`,
    "",
    "DATOS DE ENVÍO",
    `Nombre: ${form.name.trim()}`,
    `Teléfono: ${form.phone.trim()}`,
    `Correo: ${form.email.trim()}`,
    `Ciudad: ${form.city === form.department ? form.city : `${form.city}, ${form.department}`}`,
    `Dirección: ${form.address.trim()}`,
    form.notes.trim() ? `Observaciones: ${form.notes.trim()}` : null,
    "",
    `Método de pago: ${payment.name}`,
    "Quedo atento al valor del envío para realizar el pago.",
  ]
    .filter((l) => l !== null)
    .join("\n")
}

function Checkout() {
  const { items, clearCart, lastViewedProductPath } = useCart()
  const { products } = useProducts()
  useDocumentTitle("Finalizar pedido")

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    department: "",
    city: "",
    address: "",
    notes: "",
    payment: "nequi",
  })
  const [errors, setErrors] = useState({})
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [waUrl, setWaUrl] = useState(null)

  // Al enviar el pedido, la pantalla de «Casi listo» se muestra desde arriba.
  useEffect(() => {
    if (waUrl) window.scrollTo({ top: 0 })
  }, [waUrl])

  const detailed = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return product ? { ...item, product } : null
    })
    .filter(Boolean)

  const total = detailed.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const payment = PAYMENT_METHODS.find((m) => m.id === form.payment)

  // Al corregir una casilla se quita su aviso rojo.
  const clearErrors = (...fields) =>
    setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([key]) => !fields.includes(key))))

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    clearErrors(field)
  }

  // Al cambiar de departamento se borra la ciudad, porque cambia la lista.
  // Si solo tiene una (Bogotá), queda elegida de una vez.
  const updateDepartment = (e) => {
    const department = e.target.value
    const cities = COLOMBIA[department] ?? []
    setForm((prev) => ({ ...prev, department, city: cities.length === 1 ? cities[0] : "" }))
    clearErrors("department", "city")
  }

  const validate = () => {
    const e = {}
    if (form.name.trim().split(/\s+/).length < 2) e.name = "Escribe tu nombre y apellido"
    if (!isValidColombianPhone(form.phone)) {
      e.phone = "Ingresa un celular colombiano válido de 10 dígitos que empiece por 3"
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) e.email = "Escribe un correo electrónico válido"
    if (!form.department) e.department = "Elige tu departamento"
    if (!form.city) e.city = form.department ? "Elige tu ciudad o municipio" : "Elige primero el departamento y luego tu ciudad"
    if (form.address.trim().length < 5) e.address = "Escribe tu dirección completa"
    if (!acceptedTerms) e.terms = "Debes aceptar los términos y la política de privacidad para continuar"
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    const firstError = FIELD_ORDER.find((field) => e[field])
    if (firstError) {
      // Lleva la pantalla al primer campo con error: en el celular el
      // mensaje suele quedar arriba, fuera de la vista, y el botón
      // parecería no hacer nada.
      requestAnimationFrame(() => {
        const input = document.getElementById(firstError)
        input?.scrollIntoView({ behavior: "smooth", block: "center" })
        input?.focus({ preventScroll: true })
      })
      return
    }

    const message = buildMessage(detailed, total, form, payment)
    const url = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`
    setWaUrl(url)
    window.open(url, "_blank")
  }

  // Pantalla después de enviar el pedido
  if (waUrl) {
    return (
      <div className="mx-auto max-w-2xl p-4 sm:p-8">
        <h1 className="font-display text-4xl uppercase text-white sm:text-5xl">
          Casi listo, <span className="text-amber-400">falta un paso</span>
        </h1>

        <ol className="mt-8 flex flex-col gap-5 text-base text-neutral-100">
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400 font-bold text-neutral-950">1</span>
            <span>Envía el mensaje que se abrió en WhatsApp. Ya trae tu pedido escrito.</span>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400 font-bold text-neutral-950">2</span>
            <span>Te confirmaremos el valor del envío y el total a pagar.</span>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400 font-bold text-neutral-950">3</span>
            <span>
              Paga por <strong className="text-amber-400">{payment.name}</strong>: {payment.detail}
            </span>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400 font-bold text-neutral-950">4</span>
            <span>Envía el comprobante de pago por el mismo chat y despachamos tu pedido.</span>
          </li>
        </ol>

        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-10 block rounded-full bg-amber-400 py-4 text-center text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
        >
          Abrir WhatsApp de nuevo
        </a>
        <Link
          to="/"
          onClick={clearCart}
          className="mt-4 block text-center text-sm text-neutral-300 underline hover:text-amber-400"
        >
          Ya envié mi pedido, volver al catálogo
        </Link>
      </div>
    )
  }

  if (detailed.length === 0) {
    return (
      <div className="p-8 text-center sm:p-16">
        <h1 className="font-display text-4xl uppercase text-white">Tu carrito está vacío</h1>
        <Link
          to="/#catalogo"
          className="mt-6 inline-block rounded-full bg-amber-400 px-8 py-4 text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
        >
          Ver catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl p-3 sm:p-8">
      <Link
        to="/carrito"
        className="btn-volver"
      >
        <span aria-hidden="true" className="flecha">←</span> Volver al carrito
      </Link>
      <Link
        to={lastViewedProductPath ?? "/#catalogo"}
        className="ml-3 inline-flex items-center gap-2 px-3 py-2 text-sm text-neutral-300 underline hover:text-amber-400"
      >
        Seguir comprando
      </Link>

      <h1 className="mt-6 mb-8 font-display text-3xl uppercase text-white sm:text-5xl">Finalizar pedido</h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <Field id="name" label="Nombre y apellido" error={errors.name}>
            <input id="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={inputClass} value={form.name} onChange={update("name")} placeholder="Ej: Juan Pérez" />
          </Field>

          <Field id="phone" label="Teléfono / WhatsApp" error={errors.phone}>
            <input id="phone" autoComplete="tel" required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} className={inputClass} type="tel" inputMode="tel" value={form.phone} onChange={update("phone")} placeholder="Ej: 3001234567 o +57 3001234567" />
          </Field>

          <Field id="email" label="Correo electrónico" error={errors.email}>
            <input id="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={inputClass} type="email" value={form.email} onChange={update("email")} placeholder="Ej: juan@email.com" />
          </Field>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="department" label="Departamento" error={errors.department}>
              <select id="department" autoComplete="address-level1" required aria-invalid={Boolean(errors.department)} aria-describedby={errors.department ? "department-error" : undefined} className={inputClass} value={form.department} onChange={updateDepartment}>
                <option value="">Elige tu departamento</option>
                {Object.keys(COLOMBIA).map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </Field>
            <Field id="city" label="Ciudad o municipio" error={errors.city}>
              <select id="city" autoComplete="address-level2" required disabled={!form.department} aria-invalid={Boolean(errors.city)} aria-describedby={errors.city ? "city-error" : undefined} className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-60`} value={form.city} onChange={update("city")}>
                <option value="">{form.department ? "Elige tu ciudad" : "Primero elige el departamento"}</option>
                {(COLOMBIA[form.department] ?? []).map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field id="address" label="Dirección" error={errors.address}>
            <input id="address" autoComplete="street-address" required aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "address-error" : undefined} className={inputClass} value={form.address} onChange={update("address")} placeholder="Calle, número, barrio o vereda" />
          </Field>

          <Field id="notes" label="Observaciones (opcional)">
            <textarea
              id="notes"
              className={`${inputClass} min-h-24`}
              value={form.notes}
              onChange={update("notes")}
              placeholder="Referencias de la dirección, transportadora preferida..."
            />
          </Field>

          <div>
            <p className="mb-3 text-sm font-medium text-neutral-200">¿Cómo vas a pagar?</p>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {PAYMENT_METHODS.map((m) => (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => setForm((prev) => ({ ...prev, payment: m.id }))}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-medium transition-colors sm:rounded-full sm:px-5 ${
                    form.payment === m.id
                      ? "border-amber-400 bg-amber-400 text-neutral-950"
                      : "border-neutral-600 text-neutral-200 hover:border-amber-400 hover:text-amber-400"
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-neutral-300">
              Primero confirmamos el valor del envío por WhatsApp; después haces el pago y nos envías el comprobante.
            </p>
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm text-neutral-200">
              <input
                id="terms"
                type="checkbox"
                aria-invalid={Boolean(errors.terms)}
                aria-describedby={errors.terms ? "terms-error" : undefined}
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked)
                  clearErrors("terms")
                }}
                className="mt-1 h-4 w-4 shrink-0 rounded border-neutral-600 bg-neutral-900 text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
              />
              <span>
                He leído y acepto los{" "}
                <Link to="/terminos-y-condiciones" target="_blank" className="text-amber-400 underline">
                  Términos y condiciones
                </Link>{" "}
                y la{" "}
                <Link to="/politica-de-privacidad" target="_blank" className="text-amber-400 underline">
                  Política de privacidad
                </Link>
                .
              </span>
            </label>
            {errors.terms && <p id="terms-error" className="mt-2 text-sm text-red-400">{errors.terms}</p>}
          </div>

          {Object.keys(errors).length > 0 && (
            <p role="alert" className="rounded-xl border border-red-400/60 bg-red-950/40 px-4 py-3 text-sm text-red-200">
              {Object.keys(errors).length === 1
                ? "Revisa el campo marcado en rojo para poder enviar tu pedido."
                : `Revisa los ${Object.keys(errors).length} campos marcados en rojo para poder enviar tu pedido.`}
            </p>
          )}

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-amber-400 py-4 text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
          >
            Enviar pedido por WhatsApp
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-neutral-800 bg-neutral-900 p-6 lg:sticky lg:top-24">
          <h2 className="mb-4 font-display text-2xl uppercase text-white">Tu pedido</h2>
          <div className="flex flex-col divide-y divide-neutral-800">
            {detailed.map(({ key, product, size, color, quantity }) => (
              <div key={key} className="flex gap-3 py-3">
                <img src={product.image} alt={product.name} loading="lazy" className="h-16 w-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{product.name}</p>
                  <p className="text-xs text-neutral-300">
                    {product.subcategory === "Lociones" ? `Presentación ${size}` : `Talla ${formatSize(size)} · ${color}`} · x{quantity}
                  </p>
                  {product.description && <p className="mt-1 text-xs text-neutral-400">{product.description}</p>}
                </div>
                <p className="text-sm font-bold text-amber-400">{formatPrice(product.price * quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-neutral-800 pt-4">
            <p className="text-base text-neutral-100">Subtotal</p>
            <p className="text-xl font-bold text-amber-400">{formatPrice(total)}</p>
          </div>
          <p className="mt-2 text-xs text-neutral-300">
            El subtotal no incluye envío. Confirmaremos el costo y el total por WhatsApp antes del pago.
          </p>
          <FAQLink className="mt-4 inline-block text-sm text-amber-400 underline underline-offset-2">
            Preguntas sobre pagos, envíos y cambios
          </FAQLink>
        </aside>
      </div>
    </div>
  )
}

export default Checkout
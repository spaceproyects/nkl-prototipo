import { Link, useLocation } from "react-router-dom"
import { STORE, PAYMENT_METHODS } from "../data/config"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

const whatsappUrl = `https://wa.me/${STORE.whatsapp}`

function FAQ() {
  const { state } = useLocation()
  useDocumentTitle("Preguntas frecuentes")

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-8 sm:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl uppercase text-white sm:text-5xl">
          Preguntas frecuentes
        </h1>
        <Link
          to={state?.returnTo || "/#catalogo"}
          state={Number.isFinite(state?.returnScrollY)
            ? { restoreScrollY: state.returnScrollY }
            : undefined}
          className="inline-flex min-h-11 items-center gap-1 text-sm text-neutral-400 transition-colors hover:text-amber-400"
        >
          <span aria-hidden="true">←</span>
          Volver
        </Link>
      </div>
      <p className="mt-3 text-neutral-300">
        Información útil para elegir, pedir y recibir tus productos NKL.
      </p>

      <div className="mt-8 divide-y divide-neutral-800 rounded-2xl border border-neutral-800 bg-neutral-900/50 px-5 sm:px-7">
        <details className="group py-5">
          <summary className="cursor-pointer font-semibold text-white marker:text-amber-400">
            ¿Cómo hago un pedido?
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Agrega los productos al carrito y completa tus datos. Al continuar,
            se abrirá WhatsApp con el pedido para que confirmemos disponibilidad,
            envío y total antes del pago.
          </p>
        </details>

        <details className="group py-5">
          <summary className="cursor-pointer font-semibold text-white marker:text-amber-400">
            ¿Qué medios de pago reciben?
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Recibimos {PAYMENT_METHODS.map((method) => method.name).join(", ")}.
            Confirma por WhatsApp los datos de pago y el total con envío antes
            de transferir.
          </p>
        </details>

        <details className="group py-5">
          <summary className="cursor-pointer font-semibold text-white marker:text-amber-400">
            ¿Cuánto cuesta y cuánto tarda el envío?
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Hacemos envíos locales y a todo Colombia por Coordinadora o
            Servientrega. El costo y el tiempo dependen del destino y de la
            transportadora; te los confirmamos por WhatsApp antes del pago.
          </p>
        </details>

        <details className="group py-5">
          <summary className="cursor-pointer font-semibold text-white marker:text-amber-400">
            ¿Cómo elijo mi talla?
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            En los productos que tienen guía, abre “Guía de tallas” en su ficha.
            Las medidas son orientativas y el ajuste puede variar según el
            fabricante y el corte. Si tienes dudas,{" "}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-amber-400 underline"
            >
              consúltanos por WhatsApp
            </a>
            .
          </p>
        </details>

        <details className="group py-5">
          <summary className="cursor-pointer font-semibold text-white marker:text-amber-400">
            ¿Puedo solicitar un cambio o devolución?
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Sí, según las condiciones y excepciones de nuestra{" "}
            <Link to="/politica-de-reembolso" className="text-amber-400 underline">
              política de reembolso
            </Link>
            . Escríbenos por WhatsApp para recibir los pasos según tu caso.
          </p>
        </details>

        <details className="group py-5">
          <summary className="cursor-pointer font-semibold text-white marker:text-amber-400">
            ¿Qué hago si recibo un producto defectuoso o diferente?
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Contáctanos por WhatsApp con fotos del producto y del empaque para
            revisar el caso y orientarte sobre la garantía. Consulta también los{" "}
            <Link to="/terminos-y-condiciones" className="text-amber-400 underline">
              términos y condiciones
            </Link>
            .
          </p>
        </details>
      </div>
    </section>
  )
}

export default FAQ

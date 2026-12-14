// Beneficios de la tienda, justo debajo del banner. Generan confianza antes
// de comprar (lo hacen casi todas las tiendas en línea grandes).
// Los datos salen de la información real de NKL (envíos, pagos, políticas).
const ITEMS = [
  {
    title: "Envíos a toda Colombia",
    text: "Coordinadora o Servientrega",
    icon: <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
  },
  {
    title: "Pagos fáciles",
    text: "Nequi, Bre-B o Davivienda",
    icon: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
  },
  {
    title: "Cambios y devoluciones",
    text: "Hasta 5 días hábiles",
    icon: <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />,
  },
  {
    title: "Asesoría por WhatsApp",
    text: "Te ayudamos con tu talla",
    icon: <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 20l1.1-5.5A8.5 8.5 0 1 1 21 11.5Z" />,
  },
]

function TrustBar() {
  return (
    <section aria-label="Beneficios de comprar en NKL" className="border-y border-neutral-800 bg-neutral-900/60">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4">
        {ITEMS.map(({ title, text, icon }) => (
          <li key={title} className="flex items-center gap-3 px-4 py-4 sm:justify-center sm:py-5">
            <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-400">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {icon}
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-white">{title}</span>
              <span className="block text-xs text-neutral-400">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TrustBar

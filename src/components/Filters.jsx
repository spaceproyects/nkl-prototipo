import { useState } from "react"

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "border-amber-400 bg-amber-400 text-neutral-950"
          : "border-neutral-600 text-neutral-200 hover:border-amber-400 hover:text-amber-400"
      }`}
    >
      {active && <span aria-hidden="true">✓ </span>}
      {children}
    </button>
  )
}

// Con listas largas (tallas, colores) se muestran las primeras opciones y un
// botón para ver el resto; la opción elegida siempre queda a la vista.
const VISIBLE_OPTIONS = 12

function Section({ title, options, selected, onToggle }) {
  const [expanded, setExpanded] = useState(false)
  const canCollapse = options.length > VISIBLE_OPTIONS + 2
  let visible = options
  if (canCollapse && !expanded) {
    visible = options.slice(0, VISIBLE_OPTIONS)
    if (selected && !visible.includes(selected)) visible = [...visible, selected]
  }

  return (
    <div>
      <p className="mb-3 font-display text-xl uppercase tracking-wide text-white">
        {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {visible.map((option) => (
          <Chip key={option} active={selected === option} onClick={() => onToggle(option)}>
            {option}
          </Chip>
        ))}
        {canCollapse && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((e) => !e)}
            className="rounded-full px-3 py-1.5 text-sm font-medium text-amber-400 underline hover:text-white"
          >
            {expanded ? "Ver menos" : `Ver todas (${options.length})`}
          </button>
        )}
      </div>
    </div>
  )
}

function Filters({ categories, subcategories, sizes, colors, filters, setFilters, embedded = false }) {
  const [open, setOpen] = useState(false)
  const activeCount = [filters.category, filters.subcategory, filters.size, filters.color].filter(Boolean).length

  const toggle = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? null : value,
    }))
  }

  const hasFilters =
    filters.category || filters.subcategory || filters.size || filters.color

  return (
    <aside className="flex flex-col gap-4">
      {!embedded && (
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center justify-between rounded-full border border-neutral-600 px-5 py-3 text-base font-medium text-white lg:hidden"
        >
          <span>Filtros{activeCount > 0 ? ` (${activeCount})` : ""}</span>
          <span className="text-xl leading-none">{open ? "−" : "+"}</span>
        </button>
      )}

      <div className={`${embedded || open ? "flex" : "hidden"} ${embedded ? "" : "mt-6"} flex-col gap-8 lg:mt-0 lg:flex`}>
        <Section title="Categoría" options={categories} selected={filters.category} onToggle={(v) => toggle("category", v)} />

        {subcategories.length > 0 && (
          <Section title="Subcategoría" options={subcategories} selected={filters.subcategory} onToggle={(v) => toggle("subcategory", v)} />
        )}

        {sizes.length > 0 && (
          <Section title="Talla" options={sizes} selected={filters.size} onToggle={(v) => toggle("size", v)} />
        )}

        {colors.length > 0 && (
          <Section title="Color" options={colors} selected={filters.color} onToggle={(v) => toggle("color", v)} />
        )}

        {hasFilters && (
          <button
            type="button"
            onClick={() =>
              setFilters({ category: null, subcategory: null, size: null, color: null })
            }
            className="text-left text-sm text-neutral-300 underline hover:text-amber-400"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </aside>
  )
}

export default Filters
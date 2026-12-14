const actorLine = (actor, node) => ({
  x1: actor.x + (actor.x < 480 ? 15 : -15),
  y1: actor.y,
  x2: node.x,
  y2: node.y,
})

function Actor({ actor }) {
  const labelLines = actor.label.split("\n")
  return (
    <g fill="none" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx={actor.x} cy={actor.y - 36} r="12" fill="#fff" />
      <line x1={actor.x} y1={actor.y - 24} x2={actor.x} y2={actor.y + 20} />
      <line x1={actor.x - 20} y1={actor.y - 10} x2={actor.x + 20} y2={actor.y - 10} />
      <line x1={actor.x} y1={actor.y + 20} x2={actor.x - 20} y2={actor.y + 52} />
      <line x1={actor.x} y1={actor.y + 20} x2={actor.x + 20} y2={actor.y + 52} />
      <text x={actor.x} y={actor.y + 72} textAnchor="middle" fill="#171717" stroke="none" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="600">
        {labelLines.map((line, index) => <tspan key={line} x={actor.x} dy={index === 0 ? 0 : 14}>{line}</tspan>)}
      </text>
    </g>
  )
}

function UseCaseDiagram({ id, title, height, actors, nodes, actorLinks, relations }) {
  const nodeById = Object.fromEntries(nodes.map((node) => [node.id, node]))
  const actorById = Object.fromEntries(actors.map((actor) => [actor.id, actor]))

  return (
    <figure className="mt-4 min-w-0 border border-neutral-300 bg-white p-2 sm:p-4">
      <div className="min-w-0 overflow-x-auto" role="region" aria-label={`${title}, diagrama desplazable horizontalmente`}>
        <svg
          className="h-auto min-w-[760px]"
          viewBox={`0 0 960 ${height}`}
          role="img"
          aria-labelledby={`${id}-title ${id}-description`}
        >
          <title id={`${id}-title`}>{title}</title>
          <desc id={`${id}-description`}>Diagrama UML de casos de uso con actores, límites del sistema y relaciones.</desc>
          <defs>
            <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L8,4 L0,8 z" fill="#262626" />
            </marker>
          </defs>

          <rect x="145" y="22" width="650" height={height - 44} fill="#fff" stroke="#737373" strokeWidth="1.5" />
          <text x="470" y="48" textAnchor="middle" fill="#171717" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700">NKL Store</text>

          {actorLinks.map((link, index) => {
            const line = actorLine(actorById[link.actor], nodeById[link.node])
            return <line key={`${link.actor}-${link.node}-${index}`} {...line} stroke="#404040" strokeWidth="1.25" />
          })}

          {relations.map((relation) => {
            const source = nodeById[relation.from]
            const target = nodeById[relation.to]
            return (
              <g key={`${relation.from}-${relation.to}`}>
                <line
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke="#262626"
                  strokeWidth="1.4"
                  strokeDasharray="6 4"
                  markerEnd={`url(#${id}-arrow)`}
                />
                <text x={(source.x + target.x) / 2 + 9} y={(source.y + target.y) / 2 - 4} fill="#262626" fontFamily="Arial, sans-serif" fontSize="11" fontStyle="italic">{`<<${relation.type}>>`}</text>
              </g>
            )
          })}

          {nodes.map((node) => (
            <g key={node.id}>
              <ellipse cx={node.x} cy={node.y} rx={node.rx ?? 100} ry={node.ry ?? 31} fill="#fff5d6" stroke="#262626" strokeWidth="1.5" />
              <text x={node.x} y={node.y - (node.lines.length - 1) * 7} textAnchor="middle" fill="#171717" fontFamily="Arial, sans-serif" fontSize="12">
                {node.lines.map((line, index) => <tspan key={line} x={node.x} dy={index === 0 ? 0 : 14}>{line}</tspan>)}
              </text>
            </g>
          ))}

          {actors.map((actor) => <Actor key={actor.id} actor={actor} />)}
        </svg>
      </div>
      <figcaption className="px-2 pt-3 text-center text-xs leading-relaxed text-neutral-600 sm:text-sm">{title}</figcaption>
    </figure>
  )
}

const generalDiagram = {
  id: "use-cases-general",
  title: "Figura 2. Diagrama general de casos de uso de la tienda.",
  height: 700,
  actors: [
    { id: "cliente", label: "Cliente", x: 65, y: 350 },
    { id: "admin", label: "Administrador", x: 875, y: 210 },
    { id: "whatsapp", label: "WhatsApp\n«sistema externo»", x: 875, y: 565 },
  ],
  nodes: [
    { id: "catalogo", lines: ["Explorar catálogo por", "categorías"], x: 365, y: 105 },
    { id: "buscar", lines: ["Buscar productos"], x: 365, y: 190 },
    { id: "filtrar", lines: ["Filtrar productos"], x: 365, y: 275 },
    { id: "detalle", lines: ["Ver detalle del", "producto"], x: 365, y: 360 },
    { id: "carrito", lines: ["Gestionar carrito de", "compras"], x: 365, y: 445 },
    { id: "confirmar", lines: ["Confirmar pedido por", "WhatsApp"], x: 365, y: 530 },
    { id: "contacto", lines: ["Consultar información", "y contacto"], x: 365, y: 615 },
    { id: "gestionar", lines: ["Gestionar catálogo de", "productos"], x: 630, y: 260 },
    { id: "login", lines: ["Iniciar sesión como", "administrador"], x: 630, y: 145 },
  ],
  actorLinks: [
    ...["catalogo", "buscar", "filtrar", "detalle", "carrito", "confirmar", "contacto"].map((node) => ({ actor: "cliente", node })),
    { actor: "admin", node: "gestionar" },
    { actor: "whatsapp", node: "confirmar" },
    { actor: "whatsapp", node: "contacto" },
  ],
  relations: [{ from: "gestionar", to: "login", type: "include" }],
}

const catalogDiagram = {
  id: "use-cases-catalog",
  title: "Figura 3. Casos de uso del subsistema Explorar catálogo.",
  height: 420,
  actors: [{ id: "cliente", label: "Cliente", x: 65, y: 215 }],
  nodes: [
    { id: "buscar", lines: ["Buscar productos"], x: 360, y: 105 },
    { id: "filtrar", lines: ["Filtrar productos"], x: 360, y: 210 },
    { id: "detalle", lines: ["Ver detalle del", "producto"], x: 360, y: 315 },
    { id: "explorar", lines: ["Explorar catálogo por", "categorías"], x: 640, y: 210 },
  ],
  actorLinks: ["buscar", "filtrar", "detalle", "explorar"].map((node) => ({ actor: "cliente", node })),
  relations: [
    { from: "buscar", to: "explorar", type: "extend" },
    { from: "filtrar", to: "explorar", type: "extend" },
    { from: "detalle", to: "explorar", type: "extend" },
  ],
}

const cartDiagram = {
  id: "use-cases-cart",
  title: "Figura 4. Casos de uso del subsistema Gestionar carrito y pedido.",
  height: 440,
  actors: [
    { id: "cliente", label: "Cliente", x: 65, y: 230 },
    { id: "whatsapp", label: "WhatsApp\n«sistema externo»", x: 875, y: 345 },
  ],
  nodes: [
    { id: "modificar", lines: ["Modificar cantidad"], x: 360, y: 100 },
    { id: "quitar", lines: ["Quitar producto"], x: 360, y: 195 },
    { id: "ver-carrito", lines: ["Ver carrito y total"], x: 610, y: 150 },
    { id: "confirmar", lines: ["Confirmar pedido por", "WhatsApp"], x: 360, y: 330 },
    { id: "resumen", lines: ["Generar resumen del", "pedido"], x: 610, y: 330 },
  ],
  actorLinks: [
    { actor: "cliente", node: "ver-carrito" },
    { actor: "cliente", node: "confirmar" },
    { actor: "whatsapp", node: "confirmar" },
  ],
  relations: [
    { from: "modificar", to: "ver-carrito", type: "extend" },
    { from: "quitar", to: "ver-carrito", type: "extend" },
    { from: "confirmar", to: "resumen", type: "include" },
  ],
}

const adminDiagram = {
  id: "use-cases-admin",
  title: "Figura 5. Casos de uso del subsistema Gestionar catálogo.",
  height: 500,
  actors: [{ id: "admin", label: "Administrador", x: 875, y: 255 }],
  nodes: [
    { id: "login", lines: ["Iniciar sesión como", "administrador"], x: 360, y: 100 },
    { id: "crear", lines: ["Crear producto"], x: 620, y: 110 },
    { id: "editar", lines: ["Editar producto"], x: 620, y: 195 },
    { id: "agotado", lines: ["Marcar como", "agotado"], x: 620, y: 280 },
    { id: "eliminar", lines: ["Eliminar producto"], x: 620, y: 365 },
    { id: "gestionar", lines: ["Gestionar catálogo de", "productos"], x: 360, y: 250 },
  ],
  actorLinks: [{ actor: "admin", node: "gestionar" }],
  relations: [
    { from: "gestionar", to: "login", type: "include" },
    { from: "gestionar", to: "crear", type: "include" },
    { from: "gestionar", to: "editar", type: "include" },
    { from: "gestionar", to: "agotado", type: "include" },
    { from: "gestionar", to: "eliminar", type: "include" },
  ],
}

function ProjectUseCases() {
  return (
    <section id="casos-de-uso" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
      <div className="mb-6 border-b border-neutral-800 pb-4">
        <p className="text-xs font-semibold uppercase text-amber-400">2.5</p>
        <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">Diagrama de Casos de Uso</h2>
      </div>
      <p className="max-w-4xl leading-relaxed text-neutral-300">
        Primero se muestra el diagrama general, con la forma en que los roles interactúan con toda la tienda, y luego los diagramas específicos de los tres subsistemas.
      </p>

      <div className="mt-8">
        <h3 className="font-display text-2xl uppercase text-white">2.5.1 Diagrama general</h3>
        <p className="mt-3 leading-relaxed text-neutral-300">
          El cliente usa las funciones de consulta y compra. El administrador gestiona el catálogo, para lo cual siempre debe iniciar sesión. WhatsApp participa cuando se confirma el pedido y cuando el cliente escribe a la tienda.
        </p>
        <UseCaseDiagram {...generalDiagram} />
      </div>

      <div className="mt-10">
        <h3 className="font-display text-2xl uppercase text-white">2.5.2 Diagramas específicos</h3>
        <div className="mt-6 grid min-w-0 grid-cols-1 gap-8">
          <section className="min-w-0">
            <h4 className="font-display text-xl uppercase text-white">2.5.2.1 Explorar catálogo</h4>
            <p className="mt-2 leading-relaxed text-neutral-300">
              Buscar productos, filtrar productos y ver el detalle son acciones opcionales: ocurren solo si el cliente las elige mientras explora el catálogo, por eso extienden ese caso de uso.
            </p>
            <UseCaseDiagram {...catalogDiagram} />
          </section>

          <section className="min-w-0">
            <h4 className="font-display text-xl uppercase text-white">2.5.2.2 Gestionar carrito y pedido</h4>
            <p className="mt-2 leading-relaxed text-neutral-300">
              Modificar la cantidad y quitar un producto extienden «Ver carrito y total», porque solo se hacen si el cliente lo decide. Confirmar el pedido por WhatsApp incluye siempre generar el resumen del pedido.
            </p>
            <UseCaseDiagram {...cartDiagram} />
          </section>

          <section className="min-w-0">
            <h4 className="font-display text-xl uppercase text-white">2.5.2.3 Gestionar catálogo</h4>
            <p className="mt-2 leading-relaxed text-neutral-300">
              Para gestionar el catálogo el administrador siempre debe iniciar sesión. Crear, editar, marcar como agotado y eliminar productos forman parte de esa gestión, por lo que se incluyen en ella. Este subsistema corresponde a los requisitos RF09 y RF10.
            </p>
            <UseCaseDiagram {...adminDiagram} />
          </section>
        </div>
      </div>
    </section>
  )
}

export default ProjectUseCases
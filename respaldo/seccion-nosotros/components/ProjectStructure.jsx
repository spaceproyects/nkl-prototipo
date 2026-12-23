const classDefinitions = [
  { name: "Categoría", x: 25, y: 235, width: 155, attributes: ["- id", "- nombre"], methods: ["+ listarProductos()"] },
  { name: "Catálogo", x: 220, y: 205, width: 195, attributes: ["- productos"], methods: ["+ listarPorCategoría()", "+ buscar(texto)", "+ filtrar(criterios)"] },
  { name: "Producto", x: 345, y: 430, width: 220, attributes: ["- id", "- nombre", "- descripción", "- precio", "- fotos", "- tallas", "- color", "- agotado"], methods: ["+ marcarAgotado()", "+ marcarDisponible()"] },
  { name: "Administrador", x: 495, y: 195, width: 200, attributes: ["- usuario", "- contraseña"], methods: ["+ iniciarSesión()", "+ crearProducto()", "+ editarProducto()", "+ eliminarProducto()"] },
  { name: "Carrito", x: 745, y: 22, width: 185, attributes: ["- items"], methods: ["+ agregarProducto()", "+ cambiarCantidad()", "+ quitarProducto()", "+ calcularTotal()"] },
  { name: "ItemCarrito", x: 690, y: 235, width: 180, attributes: ["- talla", "- cantidad"], methods: ["+ calcularSubtotal()"] },
  { name: "Pedido", x: 895, y: 215, width: 190, attributes: ["- nombreCliente", "- comentarios", "- total"], methods: ["+ generarResumen()", "+ abrirWhatsApp()"] },
  { name: "InformaciónTienda", x: 895, y: 470, width: 190, attributes: ["- nombre", "- whatsapp", "- dirección"], methods: ["+ consultarContacto()"] },
]

const classRelations = [
  { x1: 180, y1: 295, x2: 345, y2: 460, label: "agrupa", x: 240, y: 350, left: "1", right: "0..*" },
  { x1: 330, y1: 335, x2: 390, y2: 430, label: "contiene", x: 340, y: 380, left: "1", right: "0..*" },
  { x1: 545, y1: 355, x2: 500, y2: 430, label: "gestiona", x: 530, y: 395, left: "1", right: "0..*" },
  { x1: 835, y1: 150, x2: 780, y2: 235, label: "tiene", x: 825, y: 195, left: "1", right: "0..*" },
  { x1: 920, y1: 100, x2: 960, y2: 215, label: "genera", x: 945, y: 160, left: "1", right: "0..1" },
  { x1: 690, y1: 290, x2: 565, y2: 485, label: "se refiere a", x: 630, y: 385, left: "0..*", right: "1" },
  { x1: 990, y1: 365, x2: 990, y2: 470, label: "se envía a", x: 1015, y: 420, left: "0..*", right: "1" },
]

const toolRows = [
  ["React", "Construir la interfaz con componentes reutilizables (tarjeta de producto, carrito, formularios).", "Permite reutilizar piezas y cambiar los textos sin tocar la lógica de la tienda (RNF14 y RNF15).", "Definida"],
  ["Vite", "Crear y ejecutar el proyecto y generar la versión para publicar.", "Arranca rápido y genera archivos livianos, lo que ayuda a cumplir el tiempo de carga (RNF10).", "Definida"],
  ["HTML, CSS y JavaScript", "Estructura, estilos y funcionamiento del sitio.", "Son estándares del navegador y funcionan en celular, tableta y computador (RNF13).", "Definida"],
  ["WhatsApp (enlace de chat)", "Abrir una conversación con NKL con el pedido ya escrito.", "Es el canal que NKL ya usa con sus clientes y evita montar una pasarela de pagos.", "Definida"],
  ["Notion", "Tablero de tareas del equipo.", "Permite repartir el trabajo entre backend, frontend y documentación (1.3.8), y ver el estado de cada tarea.", "Definida"],
  ["Figma", "Bocetos, wireframes y mockups (2.13).", "Es gratuita, se usa desde el navegador y permite trabajar en equipo.", "Propuesta"],
  ["Git y GitHub", "Control de versiones y trabajo en equipo sobre el código.", "Deja historial de cambios y evita que se pisen los cambios de cada integrante.", "Propuesta"],
  ["Visual Studio Code", "Editor de código.", "Es gratuito y tiene extensiones para React.", "Propuesta"],
  ["W3C Validator, TAW y Lighthouse", "Evaluación automática de la accesibilidad y del rendimiento del sitio.", "Ayudan a comprobar el nivel AA de WCAG 2.1 (RNF04) y el tiempo de carga (RNF10).", "Propuesta"],
  ["Backend y base de datos", "Guardar el catálogo y los datos del administrador.", "Se elegirán en la etapa de desarrollo (3.2) según lo que necesite el catálogo.", "Por definir"],
  ["Hosting y dominio", "Publicar la tienda en internet con HTTPS (RNF09).", "Depende del presupuesto, que por ahora es de $0 (1.3.8).", "Por definir"],
]

const navigationRows = [
  ["Encabezado (siempre visible)", "Logo NKL (lleva a Inicio), «Hombre», «Mujer», «Accesorios», «Contacto», campo de búsqueda y carrito con el número de productos.", "Llegar a cualquier categoría, buscar y ver el carrito desde cualquier página."],
  ["Botón de WhatsApp", "«Escríbenos por WhatsApp», flotante en las páginas principales.", "Resolver dudas al instante (RF07)."],
  ["Migas de pan", "Inicio > Hombre > Jean negro", "Saber dónde está la persona y volver a un paso anterior."],
  ["Lista de productos", "Filtros: «Categoría», «Talla», «Color» y «Precio». Orden: «Ordenar por».", "Acotar el catálogo sin salir de la lista (RF03)."],
  ["Carrito", "«Tu carrito», «Seguir comprando» y «Enviar pedido por WhatsApp».", "Pasar del carrito al pedido en un solo paso."],
  ["Pie de página", "«Cómo comprar», «Contacto», «Tratamiento de datos» y la ubicación de la tienda.", "Información de ayuda y de confianza que no necesita estar en el menú."],
  ["Zona de administración", "«Iniciar sesión», «Productos» y «Cerrar sesión». No aparece en el menú del cliente.", "Separar las funciones del administrador de las del cliente (RNF07)."],
]

const classDescriptions = [
  ["Categoría", "Agrupa los productos en Hombre, Mujer y Accesorios.", "RF01"],
  ["Catálogo", "Reúne todos los productos de la tienda. Permite listarlos por categoría, buscarlos por nombre o palabra clave y filtrarlos por talla, color y precio.", "RF01, RF02, RF03"],
  ["Producto", "Es cada prenda o accesorio que se vende: nombre, descripción, precio, fotos, tallas, color y si está agotado.", "RF04, RF09"],
  ["Carrito", "Guarda lo que el cliente va eligiendo. Agrega productos, cambia cantidades, quita productos y calcula el total.", "RF05"],
  ["ItemCarrito", "Es cada línea del carrito: un producto con su talla y su cantidad. Calcula el subtotal de esa línea.", "RF05"],
  ["Pedido", "Es el resumen que se envía a NKL: nombre del cliente, comentarios, productos y total. Genera el mensaje y abre WhatsApp.", "RF06"],
  ["InformaciónTienda", "Guarda los datos de NKL: nombre, número de WhatsApp y dirección en Santander de Quilichao.", "RF07"],
  ["Administrador", "Es quien mantiene el catálogo. Inicia sesión y crea, edita o elimina productos.", "RF09, RF10"],
]

function ProjectTable({ caption, headers, rows, minWidth = "min-w-[680px]" }) {
  return (
    <div className="min-w-0 overflow-x-auto border border-neutral-800">
      <table className={`w-full ${minWidth} text-left text-sm`}>
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-neutral-900 text-neutral-200">
          <tr>{headers.map((header) => <th key={header} scope="col" className="px-3 py-3 font-semibold">{header}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-neutral-800">
          {rows.map((row, rowIndex) => (
            <tr key={`${caption}-${rowIndex}`} className="align-top">
              {row.map((cell, cellIndex) => <td key={`${caption}-${rowIndex}-${cellIndex}`} className={`px-3 py-3 leading-relaxed ${cellIndex === 0 ? "font-medium text-white" : "text-neutral-300"}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ClassBox({ definition }) {
  const { name, x, y, width, attributes, methods } = definition
  const headerHeight = 28
  const rowHeight = 20
  const methodDivider = methods.length ? 9 : 0
  const height = headerHeight + attributes.length * rowHeight + methodDivider + methods.length * rowHeight
  const methodStart = headerHeight + attributes.length * rowHeight + methodDivider

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill="#fff2cb" stroke="#171717" strokeWidth="1.7" />
      <line x1={x} y1={y + headerHeight} x2={x + width} y2={y + headerHeight} stroke="#171717" strokeWidth="1.4" />
      <text x={x + width / 2} y={y + 19} textAnchor="middle" fill="#171717" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="600">{name}</text>
      {attributes.map((attribute, index) => <text key={attribute} x={x + 10} y={y + headerHeight + 16 + index * rowHeight} fill="#171717" fontFamily="Arial, sans-serif" fontSize="13">{attribute}</text>)}
      {methods.length > 0 && (
        <>
          <line x1={x} y1={y + methodStart - methodDivider} x2={x + width} y2={y + methodStart - methodDivider} stroke="#171717" strokeWidth="1.1" />
          {methods.map((method, index) => <text key={method} x={x + 10} y={y + methodStart + 14 + index * rowHeight} fill="#171717" fontFamily="Arial, sans-serif" fontSize="12">{method}</text>)}
        </>
      )}
    </g>
  )
}

function ClassDiagram() {
  return (
    <figure className="mt-5 min-w-0 border border-neutral-800 bg-white p-2 sm:p-4">
      <div className="min-w-0 overflow-x-auto" role="region" aria-label="Diagrama de clases, desplazable horizontalmente">
        <svg className="h-auto min-w-[1000px]" viewBox="0 0 1120 680" role="img" aria-labelledby="class-diagram-title class-diagram-desc">
          <title id="class-diagram-title">Diagrama de clases de la tienda NKL</title>
          <desc id="class-diagram-desc">Diagrama UML con las clases Categoría, Catálogo, Producto, Administrador, Carrito, ItemCarrito, Pedido e InformaciónTienda y sus relaciones.</desc>
          {classRelations.map((relation) => (
            <g key={`${relation.label}-${relation.x1}`}>
              <line x1={relation.x1} y1={relation.y1} x2={relation.x2} y2={relation.y2} stroke="#262626" strokeWidth="1.5" />
              <text x={relation.x} y={relation.y} fill="#171717" fontFamily="Arial, sans-serif" fontSize="12">{relation.label}</text>
              <text x={relation.x1} y={relation.y1 - 5} fill="#171717" fontFamily="Arial, sans-serif" fontSize="11">{relation.left}</text>
              <text x={relation.x2} y={relation.y2 + 15} fill="#171717" fontFamily="Arial, sans-serif" fontSize="11">{relation.right}</text>
            </g>
          ))}
          {classDefinitions.map((definition) => <ClassBox key={definition.name} definition={definition} />)}
        </svg>
      </div>
      <figcaption className="px-2 pt-3 text-center text-xs text-neutral-600 sm:text-sm">Diagrama de clases principales de la tienda NKL.</figcaption>
    </figure>
  )
}

const siteMapNodes = [
  { id: "inicio", x: 35, y: 240, width: 135, height: 62, lines: ["Inicio"] },
  { id: "hombre", x: 250, y: 42, width: 160, height: 58, lines: ["Hombre"] },
  { id: "mujer", x: 250, y: 122, width: 160, height: 58, lines: ["Mujer"] },
  { id: "accesorios", x: 250, y: 202, width: 160, height: 58, lines: ["Accesorios"] },
  { id: "resultados", x: 250, y: 282, width: 160, height: 62, lines: ["Resultados", "de búsqueda"] },
  { id: "carrito", x: 250, y: 372, width: 160, height: 58, lines: ["Carrito"] },
  { id: "contacto", x: 250, y: 452, width: 160, height: 62, lines: ["Contacto", "y ubicación"] },
  { id: "detalle", x: 610, y: 135, width: 180, height: 72, lines: ["Detalle", "del producto"] },
  { id: "pedido", x: 610, y: 365, width: 205, height: 82, lines: ["Resumen y envío", "del pedido", "(WhatsApp)"] },
  { id: "login", x: 250, y: 580, width: 160, height: 62, lines: ["Iniciar sesión"], admin: true },
  { id: "panel", x: 500, y: 580, width: 170, height: 62, lines: ["Panel de", "productos"], admin: true },
  { id: "formulario", x: 755, y: 580, width: 180, height: 62, lines: ["Formulario", "de producto"], admin: true },
]

const siteMapLinks = [
  ["inicio", "hombre"], ["inicio", "mujer"], ["inicio", "accesorios"], ["inicio", "resultados"],
  ["hombre", "detalle"], ["mujer", "detalle"], ["accesorios", "detalle"], ["resultados", "detalle"],
  ["inicio", "carrito"], ["carrito", "pedido"], ["inicio", "contacto"], ["inicio", "login"],
  ["login", "panel"], ["panel", "formulario"],
]

function SiteMapDiagram() {
  const nodeById = Object.fromEntries(siteMapNodes.map((node) => [node.id, node]))
  return (
    <figure className="mt-5 min-w-0 border border-neutral-800 bg-white p-2 sm:p-4">
      <div className="min-w-0 overflow-x-auto" role="region" aria-label="Mapa del sitio, desplazable horizontalmente">
        <svg className="h-auto min-w-[900px]" viewBox="0 0 980 700" role="img" aria-labelledby="sitemap-title sitemap-desc">
          <title id="sitemap-title">Mapa del sitio NKL Store</title>
          <desc id="sitemap-desc">Mapa de navegación del cliente y área delimitada para las páginas de administración.</desc>
          <defs>
            <marker id="sitemap-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L8,4 L0,8 z" fill="#171717" /></marker>
          </defs>
          <rect x="210" y="540" width="745" height="125" fill="none" stroke="#737373" strokeWidth="1.5" strokeDasharray="8 6" />
          <text x="582" y="533" textAnchor="middle" fill="#525252" fontFamily="Arial, sans-serif" fontSize="13">Solo administrador</text>
          {siteMapLinks.map(([fromId, toId]) => {
            const from = nodeById[fromId]
            const to = nodeById[toId]
            const startX = from.x + from.width
            const startY = from.y + from.height / 2
            const endX = to.x
            const endY = to.y + to.height / 2
            return <line key={`${fromId}-${toId}`} x1={startX} y1={startY} x2={endX} y2={endY} stroke="#262626" strokeWidth="1.6" markerEnd="url(#sitemap-arrow)" />
          })}
          {siteMapNodes.map((node) => (
            <g key={node.id}>
              <rect x={node.x} y={node.y} width={node.width} height={node.height} rx="16" fill={node.admin ? "#e5e5e5" : "#fff2cb"} stroke="#171717" strokeWidth="1.7" />
              <text x={node.x + node.width / 2} y={node.y + node.height / 2 - (node.lines.length - 1) * 7} textAnchor="middle" fill="#171717" fontFamily="Arial, sans-serif" fontSize="14">
                {node.lines.map((line, index) => <tspan key={line} x={node.x + node.width / 2} dy={index === 0 ? 0 : 15}>{line}</tspan>)}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="px-2 pt-3 text-center text-xs text-neutral-600 sm:text-sm">Mapa de navegación de la tienda: el área gris corresponde solo al administrador.</figcaption>
    </figure>
  )
}

function ProjectStructure() {
  return (
    <>
      <section id="clases" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <div className="mb-6 border-b border-neutral-800 pb-4">
          <p className="text-xs font-semibold uppercase text-amber-400">2.7</p>
          <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">Diagrama de clases</h2>
        </div>
        <p className="max-w-4xl leading-relaxed text-neutral-300">
          El diagrama muestra las clases principales de la tienda, qué datos guarda cada una y cómo se relacionan. El cliente no necesita cuenta, por eso no aparece como clase: su nombre solo se usa dentro del pedido.
        </p>
        <ClassDiagram />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Descripción de las clases</h3>
        <ProjectTable caption="Descripción de las clases del sistema" headers={["Clase", "Qué representa y qué hace", "Requisitos"]} rows={classDescriptions} minWidth="min-w-[720px]" />
      </section>

      <section id="herramientas" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <div className="mb-6 border-b border-neutral-800 pb-4">
          <p className="text-xs font-semibold uppercase text-amber-400">2.8</p>
          <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">Selección de herramientas de software y tecnologías a utilizar</h2>
        </div>
        <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">
          Estas son las herramientas y tecnologías que usaremos para diseñar, desarrollar y probar la tienda. Las marcadas como «Definida» ya están en uso, las «Propuesta» son sugerencias del equipo y las «Por definir» se decidirán más adelante.
        </p>
        <ProjectTable caption="Herramientas y tecnologías seleccionadas para el proyecto" headers={["Herramienta", "Para qué se usa", "Por qué la elegimos", "Estado"]} rows={toolRows} minWidth="min-w-[940px]" />
        <p className="mt-5 max-w-4xl border-l-2 border-amber-400 pl-4 leading-relaxed text-neutral-300">
          Las decisiones sobre el hosting, el dominio y el backend dependen del presupuesto y se confirmarán con el cliente antes de la etapa de desarrollo.
        </p>
      </section>

      <section id="arquitectura" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <div className="mb-6 border-b border-neutral-800 pb-4">
          <p className="text-xs font-semibold uppercase text-amber-400">2.9</p>
          <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">Arquitectura de la información (estructura de navegación del sistema)</h2>
        </div>
        <p className="max-w-4xl leading-relaxed text-neutral-300">
          La arquitectura de la información organiza el contenido para que cada persona encuentre lo que busca sin pensarlo mucho. Para NKL partimos de tres ideas: pocas opciones en el menú, nombres que ya se usan en una tienda de ropa y pocos clics para llegar a lo importante. <strong className="text-white">Meta:</strong> desde el inicio, el cliente llega al detalle de un producto en 2 clics y al carrito en 1.
        </p>
        <h3 className="mt-8 font-display text-2xl uppercase text-white">2.9.1 Mapa del sitio</h3>
        <p className="mt-2 leading-relaxed text-neutral-300">El mapa muestra cómo se conectan las páginas de la tienda. Lo que está en gris es solo para el administrador y no aparece en el menú del cliente. El carrito se puede abrir desde cualquier página.</p>
        <SiteMapDiagram />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">2.9.2 Navegación y etiquetado</h3>
        <p className="mb-5 max-w-4xl leading-relaxed text-neutral-300">La navegación usa siempre las mismas palabras y el mismo orden, para que la persona aprenda una vez y no tenga que volver a pensarlo.</p>
        <ProjectTable caption="Zonas, etiquetas y objetivos de navegación" headers={["Zona", "Elementos y etiquetas", "Para qué sirve"]} rows={navigationRows} minWidth="min-w-[820px]" />
      </section>
    </>
  )
}

export default ProjectStructure
import { Link } from "react-router-dom"
import logo from "../assets/images/nkl-logo.png"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import ProjectResearch from "../components/ProjectResearch"

const participants = [
  { name: "Juan Manuel Sánchez", type: "Responsable", role: "Desarrollo backend" },
  { name: "Emmanuel Muñoz Dorado", type: "Responsable", role: "Documentación" },
  { name: "Juan José Cifuentes Peña", type: "Responsable", role: "Desarrollo frontend" },
  { name: "Nicolás Banderas Balanta", type: "Involucrado", role: "Cliente y propietario de NKL" },
  { name: "Julián A. Balanta S., M.Sc.", type: "Involucrado", role: "Docente del curso" },
]

const communicationChannels = [
  {
    mechanism: "Grupo de WhatsApp del equipo",
    type: "Interna",
    use: "Coordinar el trabajo del día a día y avisar de cambios o dudas. Se eligió porque es rápido y todos lo usan a diario.",
    owner: "Todo el equipo",
  },
  {
    mechanism: "Reunión semanal corta",
    type: "Interna",
    use: "Revisar avances, repartir tareas y resolver bloqueos. Puede ser presencial o virtual y se hace una vez por semana.",
    owner: "Todo el equipo; documentación registra los acuerdos",
  },
  {
    mechanism: "Tablero de tareas (Notion)",
    type: "Interna",
    use: "Ver quién hace qué y en qué estado va cada tarea, para no duplicar trabajo.",
    owner: "Cada integrante actualiza sus tareas",
  },
  {
    mechanism: "Carpeta compartida de documentos",
    type: "Interna",
    use: "Guardar la versión vigente de los documentos de entrega, para que todos trabajen sobre el mismo archivo.",
    owner: "Documentación",
  },
  {
    mechanism: "Correo institucional",
    type: "Externa",
    use: "Enviar las entregas y las consultas formales al docente. Deja constancia escrita y con fecha.",
    owner: "Documentación",
  },
  {
    mechanism: "Asesorías con el docente",
    type: "Externa",
    use: "Resolver dudas del proyecto y recibir retroalimentación antes de cada entrega.",
    owner: "Todo el equipo",
  },
  {
    mechanism: "WhatsApp con el cliente",
    type: "Externa",
    use: "Canal habitual para hablar con el propietario de NKL, quien ya usa WhatsApp para atender a sus clientes.",
    owner: "Documentación, con apoyo del equipo",
  },
  {
    mechanism: "Reuniones con el cliente",
    type: "Externa",
    use: "Mostrar avances y validar decisiones (catálogo, textos, colores) en momentos clave, como antes de cada entrega.",
    owner: "Todo el equipo y el cliente",
  },
]

const palette = [
  { name: "Negro", hex: "#0A0A0A", usage: "Fondo general, encabezado y carrito" },
  { name: "Amarillo ámbar", hex: "#FFB900", usage: "Botones, precios, insignias y detalles destacados" },
  { name: "Blanco", hex: "#FFFFFF", usage: "Títulos y textos principales" },
]

const scheduleTicks = ["5 oct", "12 oct", "19 oct", "26 oct", "2 nov", "9 nov", "16 nov", "23 nov", "30 nov", "7 dic", "14 dic"]
const scheduleItems = [
  { title: "Planificación del proyecto", dates: "5 oct – 15 oct", start: 0, end: 14.3, status: "completed", milestone: "Entrega parcial 1" },
  { title: "Investigación y estrategia de contenido (entrevistas y revisión de documentos)", dates: "16 oct – 31 oct", start: 15.7, end: 37.1 },
  { title: "Especificación de requisitos (ERS), usuarios y casos de uso", dates: "19 oct – 7 nov", start: 20, end: 47.1 },
  { title: "Historias de usuario, diagrama de clases y arquitectura de la información", dates: "2 nov – 14 nov", start: 40, end: 57.1 },
  { title: "Tono y voz, y redacción de los textos de la interfaz (UX Writing)", dates: "9 nov – 28 nov", start: 50, end: 77.1 },
  { title: "Desarrollo y ajuste del prototipo (React y Vite)", dates: "9 nov – 5 dic", start: 50, end: 87.1 },
  { title: "Pruebas con usuarios y revisión con el cliente", dates: "23 nov – 12 dic", start: 70, end: 97.1 },
]

const SectionHeading = ({ number, children }) => (
  <div className="mb-6 border-b border-neutral-800 pb-4">
    <p className="text-xs font-semibold uppercase text-amber-400">{number}</p>
    <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">{children}</h2>
  </div>
)

const Subheading = ({ number, children }) => (
  <h3 className="font-display text-xl uppercase text-white sm:text-2xl">
    <span className="mr-2 text-amber-400">{number}</span>{children}
  </h3>
)

function About() {
  useDocumentTitle("Nosotros y el proyecto")

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <header className="border-b border-neutral-800 pb-8 sm:pb-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase text-amber-400">NKL Store · Información institucional</p>
            <h1 className="mt-3 font-display text-4xl uppercase leading-tight text-white sm:text-6xl">
              Nosotros y el proyecto
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
              Quiénes desarrollan la tienda, para quién se construye y cómo se organiza el proyecto.
            </p>
          </div>
          <img src={logo} alt="Logo de NKL: corona dorada sobre las letras NKL" className="h-24 w-auto self-start object-contain sm:h-32" />
        </div>
        <nav aria-label="Secciones de esta página" className="mt-8 flex flex-wrap gap-2 text-sm">
          <a href="#desarrolladora" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Equipo desarrollador</a>
          <a href="#cliente" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Cliente NKL</a>
          <a href="#proyecto" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Proyecto</a>
          <a href="#comunicaciones" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Comunicaciones</a>
          <a href="#cronograma" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Cronograma</a>
          <a href="#diseno" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Diseño y estrategia</a>
        </nav>
      </header>

      <div className="divide-y divide-neutral-800">
        <section id="desarrolladora" className="scroll-mt-24 py-10 sm:py-14">
          <SectionHeading number="1.1">Empresa desarrolladora</SectionHeading>
          <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
            <div className="min-w-0 space-y-8">
              <div>
                <Subheading number="1.1.1">Nombre y razón social</Subheading>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="border-l-2 border-amber-400 pl-4">
                    <dt className="text-sm text-neutral-400">Nombre</dt>
                    <dd className="mt-1 font-semibold text-white">NKL Store</dd>
                  </div>
                  <div className="border-l-2 border-amber-400 pl-4">
                    <dt className="text-sm text-neutral-400">Razón social</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-neutral-200">Proyecto de colaboración con una persona cercana que emprende su negocio y desea tener su sitio web.</dd>
                  </div>
                </dl>
              </div>

              <div>
                <Subheading number="1.1.2">Elementos de marca</Subheading>
                <div className="mt-4 flex flex-wrap items-center gap-4 border border-neutral-800 bg-neutral-900/50 p-4">
                  <img src={logo} alt="Logo de NKL, marca del cliente utilizada en el sitio" className="h-14 w-auto object-contain" />
                  <div>
                    <p className="text-sm font-semibold text-white">Logo utilizado en el sitio: NKL</p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">Es la marca del cliente; NKL Store es el nombre del equipo desarrollador y no cuenta con un logo independiente definido.</p>
                  </div>
                </div>
                <p className="mt-3 text-neutral-200">Eslogan: <strong className="text-amber-400">«Tu regla, tu estilo».</strong></p>
              </div>

              <div>
                <Subheading number="1.1.3">¿Quiénes somos?</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">
                  Somos tres jóvenes estudiantes de Tecnología en Desarrollo de Software de la Universidad del Valle, Sede Norte del Cauca. Nuestro lema, «Tu regla, tu estilo», resume lo que buscamos: que cada persona se sienta libre de ser quien es.
                </p>
              </div>

              <div>
                <Subheading number="1.1.4">Visión</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">
                  Ser un equipo de desarrollo comprometido, cercano y confiable, que crea tiendas en línea claras y fáciles de usar y ayuda a los negocios locales a crecer en el entorno digital.
                </p>
              </div>

              <div>
                <Subheading number="1.1.5">Portafolio de servicios y productos</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">
                  Diseño y desarrollo de sitios web y tiendas en línea, con catálogo, búsqueda y filtros, carrito de compras y contacto por WhatsApp.
                </p>
                <p className="mt-3 leading-relaxed text-neutral-300">
                  Producto desarrollado en este proyecto: tienda web NKL con catálogo digital, flujo de pedido y contacto por WhatsApp.
                </p>
              </div>
            </div>

            <div className="min-w-0 space-y-8">
              <div>
                <Subheading number="1.1.6">Organigrama</Subheading>
                <div className="mt-4 border border-neutral-800 bg-neutral-900/50 p-4 sm:p-5">
                  <div className="border-b border-amber-400/50 pb-4 text-center">
                    <p className="font-display text-xl uppercase text-white">Organigrama del equipo NKL Store</p>
                    <p className="mt-1 text-sm text-neutral-400">Equipo de desarrollo · Universidad del Valle</p>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {participants.slice(0, 3).map((person) => (
                      <div key={person.name} className="border border-neutral-800 bg-neutral-950 p-3 text-center">
                        <p className="text-sm font-semibold text-white">{person.name}</p>
                        <p className="mt-1 text-xs text-amber-400">{person.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <Subheading number="1.1.7">Proveedores</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">Por ahora no se cuenta con proveedores. El hosting y el dominio están por definir.</p>
              </div>

              <div>
                <Subheading number="1.1.8">Infraestructura física y tecnológica</Subheading>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="border border-neutral-800 p-3"><dt className="text-xs uppercase text-neutral-400">Tecnología</dt><dd className="mt-1 text-white">React y Vite</dd></div>
                  <div className="border border-neutral-800 p-3"><dt className="text-xs uppercase text-neutral-400">Equipos</dt><dd className="mt-1 text-white">Tres computadoras portátiles</dd></div>
                  <div className="border border-neutral-800 p-3 sm:col-span-2"><dt className="text-xs uppercase text-neutral-400">Hosting</dt><dd className="mt-1 text-white">Por definir</dd></div>
                </dl>
              </div>

              <div>
                <Subheading number="1.1.9">Desarrollos y logros</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">
                  Tienda web de NKL con catálogo por categorías, búsqueda y filtros, carrito de compras, flujo de compra y contacto por WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="cliente" className="scroll-mt-24 py-10 sm:py-14">
          <SectionHeading number="1.2">Cliente</SectionHeading>
          <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="min-w-0 space-y-7">
              <div>
                <Subheading number="1.2.1">Nombre y razón social</Subheading>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div><dt className="text-sm text-neutral-400">Nombre comercial</dt><dd className="mt-1 text-lg font-semibold text-white">NKL</dd></div>
                  <div><dt className="text-sm text-neutral-400">Nombre legal</dt><dd className="mt-1 text-lg font-semibold text-white">Nicolás Banderas Balanta</dd></div>
                </dl>
                <p className="mt-4 leading-relaxed text-neutral-300">Tienda de moda con ropa, calzado y accesorios para hombre y mujer, con local en Santander de Quilichao, Cauca.</p>
                <p className="mt-3 leading-relaxed text-neutral-300"><span className="text-neutral-400">Visión (propuesta):</span> «Consolidarnos como una tienda de moda reconocida por su variedad, su estilo y una experiencia de compra accesible en Colombia».</p>
              </div>

              <div>
                <Subheading number="1.2.2">Elementos de marca del cliente</Subheading>
                <div className="mt-4 flex flex-wrap items-center gap-5 border border-neutral-800 bg-neutral-900/50 p-4">
                  <img src={logo} alt="Corona dorada sobre las letras NKL" className="h-20 w-auto object-contain" />
                  <div>
                    <p className="font-semibold text-white">Logo NKL</p>
                    <p className="text-sm text-neutral-400">Corona dorada sobre las letras NKL</p>
                    <p className="mt-2 text-sm text-neutral-200">Eslogan: «Tu regla, tu estilo».</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <p className="text-sm font-semibold text-neutral-200 sm:col-span-3">Paleta de colores</p>
                  {palette.map((color) => (
                    <div key={color.hex} className="border border-neutral-800 p-3">
                      <div className="h-12 border border-neutral-700" style={{ backgroundColor: color.hex }} aria-label={`${color.name}, ${color.hex}`} />
                      <p className="mt-2 text-sm font-semibold text-white">{color.name}</p>
                      <p className="font-mono text-xs text-amber-400">{color.hex}</p>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-400">{color.usage}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-neutral-300"><span className="text-neutral-400">Tipografía:</span> Anton para títulos y menú; Poppins para textos y precios.</p>
              </div>
            </div>

            <div className="min-w-0">
              <Subheading number="1.2.3">Portafolio de productos</Subheading>
              <p className="mt-3 leading-relaxed text-neutral-300">Ropa para hombre y mujer, jeans, leggings, pantalones, gorras, lociones, calzado y accesorios.</p>
              <div className="mt-6 border-l-2 border-amber-400 pl-5">
                <p className="font-display text-xl uppercase text-white">Una tienda para explorar</p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">La propuesta reúne las categorías de moda de NKL en un catálogo digital disponible para clientes de cualquier lugar de Colombia.</p>
                <Link to="/?categoria=Hombre#catalogo" className="mt-4 inline-flex text-sm font-semibold text-amber-400 underline underline-offset-4 hover:text-white">Explorar el catálogo</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="proyecto" className="scroll-mt-24 py-10 sm:py-14">
          <SectionHeading number="1.3">Definición del proyecto</SectionHeading>
          <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="min-w-0 space-y-7">
              <div>
                <Subheading number="1.3.1">Descripción del problema o necesidad</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">NKL necesita mostrar sus productos en línea, facilitar que los clientes los encuentren y hagan pedidos, y comunicarse con la tienda.</p>
              </div>
              <div>
                <Subheading number="1.3.2">Descripción general del problema</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">Sin un sitio web propio, el catálogo no está reunido en un espacio digital donde las personas puedan explorar productos y preparar un pedido. La solución propuesta centraliza la consulta del catálogo y guía al cliente para enviar su pedido por WhatsApp, donde NKL confirma el pago y la entrega.</p>
              </div>
              <div>
                <Subheading number="1.3.3">Situación actual del sistema</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">NKL vende hoy en su punto físico de Santander de Quilichao y hace entregas a domicilio. No tiene un sitio web propio.</p>
              </div>
              <div>
                <Subheading number="1.3.4">Situación esperada</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">Una tienda en línea donde los clientes exploren el catálogo (Hombre, Mujer y Accesorios), busquen y filtren productos, armen su carrito y envíen el pedido por WhatsApp.</p>
              </div>
              <div>
                <Subheading number="1.3.5">Justificación</Subheading>
                <p className="mt-3 leading-relaxed text-neutral-300">Una tienda web muestra el catálogo completo a toda hora y desde cualquier dispositivo. WhatsApp se usa como canal de confirmación por ser práctico y familiar, sin necesidad de una pasarela de pagos. React y Vite permiten una interfaz ágil y fácil de mantener.</p>
              </div>
              <div>
                <Subheading number="1.3.6">Alcance del producto</Subheading>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="border-l-2 border-emerald-500 bg-neutral-900/60 p-4">
                    <h4 className="text-sm font-semibold uppercase text-white">Incluye</h4>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">Catálogo por categorías, búsqueda y filtros, carrito de compras, confirmación del pedido por WhatsApp y datos de contacto.</p>
                  </div>
                  <div className="border-l-2 border-neutral-500 bg-neutral-900/60 p-4">
                    <h4 className="text-sm font-semibold uppercase text-white">No incluye</h4>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">Pagos en línea ni cálculo automático del envío.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-7">
              <div>
                <Subheading number="1.3.7">Responsables e involucrados</Subheading>
                <div className="mt-4 min-w-0 overflow-x-auto border border-neutral-800">
                  <table className="w-full min-w-[500px] text-left text-sm">
                    <thead className="bg-neutral-900 text-neutral-300">
                      <tr><th className="px-3 py-3 font-semibold">Nombre</th><th className="px-3 py-3 font-semibold">Tipo</th><th className="px-3 py-3 font-semibold">Rol</th></tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                      {participants.map((person) => (
                        <tr key={person.name}>
                          <td className="px-3 py-3 text-white">{person.name}</td>
                          <td className="px-3 py-3 text-neutral-300">{person.type}</td>
                          <td className="px-3 py-3 text-neutral-300">{person.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <Subheading number="1.3.8">Restricciones</Subheading>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="border border-neutral-800 p-3"><dt className="text-xs uppercase text-neutral-400">Presupuesto</dt><dd className="mt-1 text-white">$0 por ahora</dd></div>
                  <div className="border border-neutral-800 p-3"><dt className="text-xs uppercase text-neutral-400">Plazo</dt><dd className="mt-1 text-white">Fase de planeación entregada el 15 de octubre de 2026</dd></div>
                  <div className="border border-neutral-800 p-3"><dt className="text-xs uppercase text-neutral-400">Equipo</dt><dd className="mt-1 text-white">3 integrantes</dd></div>
                  <div className="border border-neutral-800 p-3"><dt className="text-xs uppercase text-neutral-400">Tecnologías</dt><dd className="mt-1 text-white">React y Vite</dd></div>
                  <div className="border border-neutral-800 p-3 sm:col-span-2"><dt className="text-xs uppercase text-neutral-400">Métodos de trabajo</dt><dd className="mt-1 leading-relaxed text-neutral-200">Reuniones cortas semanales, tablero de tareas para repartir trabajo y revisión conjunta antes de cada entrega.</dd></div>
                </dl>
              </div>

              <div>
                <Subheading number="1.3.9">Objetivo general del sistema</Subheading>
                <p className="mt-3 border-l-2 border-amber-400 pl-4 text-lg leading-relaxed text-white">Desarrollar una tienda virtual para NKL que muestre su catálogo de ropa, calzado y accesorios y permita a los clientes encontrar productos, hacer pedidos y comunicarse con la tienda por WhatsApp.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="comunicaciones" className="scroll-mt-24 py-10 sm:py-14">
          <SectionHeading number="1.4">Mecanismos oficiales de comunicación interna y externa y sus responsables</SectionHeading>
          <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">
            Para trabajar con orden y dejar constancia de las decisiones, el equipo usa los siguientes canales oficiales. Por el tamaño del proyecto no se usan cartas ni memos: las decisiones importantes se confirman por correo o se anotan en el acta de la reunión.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {communicationChannels.map((channel) => (
              <article key={channel.mechanism} className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-display text-lg uppercase text-white">{channel.mechanism}</h3>
                  <span className="border border-amber-400/50 px-2 py-1 text-xs uppercase text-amber-400">{channel.type}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">{channel.use}</p>
                <p className="mt-4 border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-400"><span className="font-semibold uppercase text-neutral-300">Responsable:</span> {channel.owner}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="cronograma" className="scroll-mt-24 py-10 sm:py-14">
          <SectionHeading number="1.5">Cronograma del proyecto (Diagrama de Gantt)</SectionHeading>
          <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">
            El cronograma organiza las etapas del proyecto entre octubre y diciembre de 2026. Las fechas posteriores al 15 de octubre son estimadas, porque la fecha de entrega final aún no está definida (ver 1.3.8). Se ajustarán cuando el docente la confirme.
          </p>

          <figure className="border border-neutral-800 bg-white text-neutral-950">
            <figcaption className="px-4 pt-5 text-center text-base font-semibold sm:text-lg">
              Cronograma del proyecto NKL Store (octubre a diciembre de 2026)
            </figcaption>
            <div className="min-w-0 overflow-x-auto" role="region" aria-label="Diagrama de Gantt desplazable horizontalmente">
              <div className="min-w-[980px] px-4 pb-5 pt-4 sm:px-6">
                <div className="grid gap-4 pb-3" style={{ gridTemplateColumns: "minmax(210px, 250px) minmax(0, 1fr)" }}>
                  <p className="self-end text-xs font-semibold uppercase text-neutral-600">Actividad</p>
                  <div className="relative h-7 text-[11px] text-neutral-700">
                    {scheduleTicks.map((tick, index) => {
                      const position = index * 10
                      return (
                        <span
                          key={tick}
                          className="absolute top-0 whitespace-nowrap"
                          style={{ left: `${position}%`, transform: `translateX(${index === 0 ? "0" : index === scheduleTicks.length - 1 ? "-100%" : "-50%"})` }}
                        >
                          {tick}
                        </span>
                      )
                    })}
                  </div>
                </div>

                {scheduleItems.map((item) => (
                  <div key={item.title} className="grid items-center gap-4 border-t border-neutral-200 py-2.5" style={{ gridTemplateColumns: "minmax(210px, 250px) minmax(0, 1fr)" }}>
                    <div className="pr-2 text-xs leading-snug text-neutral-800">
                      <p className="font-medium">{item.title}</p>
                      <p className="mt-1 text-[11px] text-neutral-500">{item.dates}</p>
                    </div>
                    <div
                      className="relative h-9 border-l border-neutral-300"
                      style={{ backgroundImage: "linear-gradient(to right, #e5e7eb 1px, transparent 1px)", backgroundSize: "10% 100%" }}
                    >
                      <span
                        className={`absolute top-1/2 h-4 -translate-y-1/2 ${item.status === "completed" ? "bg-[#0A0A0A]" : "bg-[#FFB900]"}`}
                        style={{ left: `${item.start}%`, width: `${item.end - item.start}%` }}
                        role="img"
                        aria-label={`${item.title}: ${item.dates}${item.status === "completed" ? ", completada" : ", fechas estimadas"}`}
                      />
                      {item.milestone && (
                        <>
                          <span
                            className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-2 border-neutral-950 bg-white"
                            style={{ left: "15.7%" }}
                            role="img"
                            aria-label="Hito: Entrega parcial 1, 16 de octubre"
                          />
                          <span className="absolute top-1/2 translate-x-4 -translate-y-1/2 whitespace-nowrap text-[11px] text-neutral-800">Entrega parcial 1</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}

                <div className="grid items-center gap-4 border-t border-neutral-200 py-2.5" style={{ gridTemplateColumns: "minmax(210px, 250px) minmax(0, 1fr)" }}>
                  <p className="text-xs font-medium text-neutral-800">Hito final</p>
                  <div
                    className="relative h-9 border-l border-neutral-300"
                    style={{ backgroundImage: "linear-gradient(to right, #e5e7eb 1px, transparent 1px)", backgroundSize: "10% 100%" }}
                  >
                    <span className="absolute top-1/2 right-1 h-3 w-3 -translate-y-1/2 rotate-45 bg-[#FFB900]" role="img" aria-label="Hito final, entrega final con fecha por definir" />
                    <span className="absolute top-1/2 right-6 -translate-y-1/2 whitespace-nowrap text-[11px] font-semibold text-neutral-800">Entrega final (fecha por definir)</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-neutral-200 pt-4 text-xs text-neutral-800">
                  <span className="inline-flex items-center gap-2"><span className="h-3 w-6 bg-[#0A0A0A]" aria-hidden="true" />Completada</span>
                  <span className="inline-flex items-center gap-2"><span className="h-3 w-6 bg-[#FFB900]" aria-hidden="true" />Fechas estimadas</span>
                </div>
              </div>
            </div>
          </figure>
        </section>
        <ProjectResearch />
      </div>

      <div className="border-t border-neutral-800 py-8 text-center">
        <p className="font-display text-2xl uppercase text-white">NKL Store</p>
        <p className="mt-1 text-sm text-neutral-400">«Tu regla, tu estilo»</p>
        <Link to="/" className="mt-4 inline-flex text-sm font-semibold text-amber-400 underline underline-offset-4 hover:text-white">Volver a la tienda</Link>
      </div>
    </div>
  )
}

export default About
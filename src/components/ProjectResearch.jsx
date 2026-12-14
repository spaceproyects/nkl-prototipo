import ProjectUseCases from "./ProjectUseCases"
import UserStories from "./UserStories"
import ProjectStructure from "./ProjectStructure"
import ProjectInterface from "./ProjectInterface"
import ProjectUXPlan from "./ProjectUXPlan"
import ContentStyleGuide from "./ContentStyleGuide"

const increments = [
  ["Incremento 1: catálogo", "Categorías (Hombre, Mujer y Accesorios), búsqueda, filtros y detalle del producto.", "Revisión con el cliente de fotos, nombres y precios."],
  ["Incremento 2: carrito y pedido", "Carrito de compras y confirmación del pedido por WhatsApp.", "Prueba del flujo completo de compra."],
  ["Incremento 3: contenido y accesibilidad", "Textos de la interfaz, mensajes de confirmación y error, tono y voz, contraste y lectura en celular.", "Revisión con la lista de chequeo del curso."],
  ["Incremento 4: ajustes finales", "Correcciones tras las pruebas con usuarios y la revisión del cliente.", "Entrega final."],
]

const interviewQuestions = [
  ["1", "¿Cómo atiende hoy a sus clientes y cómo recibe los pedidos?", "Entender la situación actual (1.3.3)."],
  ["2", "¿Qué productos se venden más y cuáles quiere destacar?", "Definir el catálogo y qué se muestra primero."],
  ["3", "¿Cómo describiría a sus clientes? ¿Qué edad tienen y cómo suelen comprar?", "Conocer a los usuarios."],
  ["4", "¿Qué dudas suelen tener antes de comprar (tallas, precios, envíos, cambios)?", "Anticipar preguntas y escribir textos de ayuda."],
  ["5", "¿Cómo quiere que «suene» la tienda: cercana, juvenil, elegante…?", "Definir el tono y la voz."],
  ["6", "¿Hay palabras o frases que quiera usar o evitar?", "Armar el vocabulario de la marca."],
  ["7", "¿Cómo prefiere recibir el pedido por WhatsApp y confirmar el pago?", "Diseñar el flujo de compra y el mensaje del pedido."],
  ["8", "¿Quién va a actualizar el catálogo (fotos, precios, productos agotados)?", "Decidir si hace falta un administrador."],
  ["9", "¿Qué tiendas o páginas le gustan como referencia?", "Reunir referentes de diseño y de contenido."],
]

const findings = [
  ["NKL vende en su local de Santander de Quilichao y hace entregas a domicilio, pero no tiene sitio web.", "La tienda debe explicar con claridad cómo hacer un pedido."],
  ["El pedido se confirma por WhatsApp y el pago se acuerda por ahí.", "Los textos del carrito deben dejar claro que no se paga en la página y qué pasa después de enviar el pedido."],
  ["Vende ropa, calzado y accesorios para hombre y mujer.", "Las categorías deben ser fáciles de reconocer y el lenguaje debe ser incluyente."],
  ["La marca tiene el eslogan «Tu regla, tu estilo» y una paleta de negro, ámbar y blanco.", "El tono debe ser cercano y directo, en línea con el eslogan, y los textos deben leerse bien sobre fondo oscuro."],
]

const sources = [
  ["Guía del proyecto del curso", "Estructura y entregables del proyecto.", "Lista de lo que debe contener este documento."],
  ["Elementos de marca de NKL", "Logo, eslogan, paleta de colores y tipografía (Anton y Poppins).", "Base visual y de tono para los textos."],
  ["Prototipo actual de la tienda", "Catálogo, búsqueda, filtros, carrito y contacto por WhatsApp.", "Punto de partida para los requisitos."],
  ["Tiendas de moda en línea similares", "Cómo organizan categorías, filtros y carrito.", "Ideas de navegación y de textos."],
  ["Pautas de accesibilidad web (WCAG 2.1)", "Contraste, textos alternativos y uso con teclado.", "Requisitos de usabilidad y accesibilidad."],
]

const functionalRequirements = [
  ["RF01 – Explorar catálogo por categorías", "El sistema deberá mostrar los productos organizados en las categorías Hombre, Mujer y Accesorios.", "Cliente", "Esencial"],
  ["RF02 – Buscar productos", "El sistema deberá permitir buscar productos escribiendo su nombre o una palabra clave.", "Cliente", "Esencial"],
  ["RF03 – Filtrar productos", "El sistema deberá permitir filtrar los productos por criterios como categoría, talla, color y precio.", "Cliente", "Esencial"],
  ["RF04 – Ver detalle del producto", "El sistema deberá mostrar, de cada producto, su nombre, fotos, descripción, precio y tallas o variantes disponibles.", "Cliente", "Esencial"],
  ["RF05 – Gestionar carrito de compras", "El sistema deberá permitir agregar productos al carrito, cambiar cantidades, quitarlos y ver el total.", "Cliente", "Esencial"],
  ["RF06 – Confirmar pedido por WhatsApp", "El sistema deberá generar un resumen del pedido y abrir WhatsApp con el mensaje listo para enviarlo a NKL.", "Cliente", "Esencial"],
  ["RF07 – Consultar información y contacto de la tienda", "El sistema deberá mostrar los datos de contacto y la ubicación de NKL, y ofrecer un botón para escribir por WhatsApp.", "Cliente", "Esencial"],
  ["RF08 – Mostrar mensajes claros del sistema", "El sistema deberá mostrar mensajes de confirmación, error y ayuda en lenguaje sencillo, que digan qué pasó y qué hacer después.", "Cliente y administrador", "Esencial"],
  ["RF09 – Gestionar catálogo de productos", "El sistema deberá permitir al administrador crear, editar, marcar como agotados y eliminar productos.", "Administrador", "Ideal"],
  ["RF10 – Iniciar sesión como administrador", "El sistema deberá pedir usuario y contraseña para acceder a las funciones de administración.", "Administrador", "Ideal"],
]

const functionalDetails = [
  {
    id: "RF01",
    name: "Explorar catálogo por categorías",
    description: "La tienda muestra tres categorías principales (Hombre, Mujer y Accesorios) en el menú y en la página de inicio. Al elegir una, el cliente ve la lista de productos con foto, nombre y precio. Los nombres de las categorías deben ser claros y fáciles de reconocer.",
    priority: "Alta",
  },
  {
    id: "RF02",
    name: "Buscar productos",
    description: "Un campo de búsqueda visible en el encabezado permite escribir el nombre del producto o una palabra clave. El sistema muestra los productos que coinciden. Si no hay resultados, muestra un mensaje que lo explique y sugiere revisar la escritura o explorar las categorías.",
    priority: "Alta",
  },
  {
    id: "RF03",
    name: "Filtrar productos",
    description: "El cliente puede acotar la lista con filtros (por ejemplo, categoría, talla, color y rango de precio) y quitarlos con un solo clic. El sistema indica cuántos productos coinciden y, si no hay ninguno, lo explica con un mensaje claro.",
    priority: "Media",
  },
  {
    id: "RF04",
    name: "Ver detalle del producto",
    description: "Al elegir un producto, el sistema abre su ficha con nombre, fotos, descripción, precio y tallas o variantes disponibles. Desde la ficha el cliente puede agregarlo al carrito. Si el producto está agotado, la ficha lo indica y no permite agregarlo.",
    priority: "Alta",
  },
  {
    id: "RF05",
    name: "Gestionar carrito de compras",
    description: "Requisito principal: permite al cliente armar su pedido. Incluye los requisitos implícitos RF5.1 – Agregar producto al carrito, RF5.2 – Modificar la cantidad de un producto, RF5.3 – Quitar un producto del carrito y RF5.4 – Calcular y mostrar el total del pedido. Cuando el carrito está vacío, el sistema lo avisa y sugiere seguir explorando.",
    priority: "Alta",
  },
  {
    id: "RF06",
    name: "Confirmar pedido por WhatsApp",
    description: "Requisito principal: permite enviar el pedido a NKL. Incluye los requisitos implícitos RF6.1 – Generar el resumen del pedido (productos, cantidades, tallas y total) y RF6.2 – Abrir WhatsApp con el mensaje listo para enviar al número de la tienda. Antes de enviar, el sistema explica que el pago y la entrega se acuerdan por WhatsApp; la tienda no cobra en línea.",
    priority: "Alta",
  },
  {
    id: "RF07",
    name: "Consultar información y contacto de la tienda",
    description: "Requisito principal: permite conocer y contactar a NKL. Incluye los requisitos implícitos RF7.1 – Consultar los datos de contacto y la ubicación de la tienda en Santander de Quilichao y RF7.2 – Escribir a NKL por WhatsApp desde un botón visible en las páginas principales.",
    priority: "Media",
  },
  {
    id: "RF08",
    name: "Mostrar mensajes claros del sistema",
    description: "El sistema usa mensajes cortos y en lenguaje cotidiano para confirmar acciones (por ejemplo, «Producto agregado»), explicar errores y orientar cuando no hay resultados o el carrito está vacío. Cada mensaje dice qué pasó y qué puede hacer la persona. Los textos mantienen el tono y la voz de NKL en toda la tienda.",
    priority: "Alta",
  },
  {
    id: "RF09",
    name: "Gestionar catálogo de productos",
    description: "Requisito principal, para el administrador. Incluye los requisitos implícitos RF9.1 – Crear producto, RF9.2 – Editar producto (nombre, descripción, precio, fotos y tallas), RF9.3 – Marcar un producto como agotado o disponible y RF9.4 – Eliminar producto. Los cambios se reflejan en el catálogo que ve el cliente.",
    priority: "Media",
  },
  {
    id: "RF10",
    name: "Iniciar sesión como administrador",
    description: "El administrador ingresa con usuario y contraseña. Si los datos no son correctos, el sistema muestra un mensaje claro sin revelar cuál de los dos falló. Solo con la sesión iniciada se puede acceder al requisito RF09.",
    priority: "Media",
  },
]

const nonFunctionalGroups = [
  {
    category: "Usabilidad",
    requirements: [
      ["RNF01", "Aprendizaje del sistema", "Una persona que entra por primera vez debe poder encontrar un producto y armar su pedido sin instrucciones, en menos de 5 minutos."],
      ["RNF02", "Lenguaje claro y coherente", "Los textos deben usar un lenguaje sencillo y un tono cercano y respetuoso, igual en toda la tienda y en línea con el eslogan «Tu regla, tu estilo»."],
      ["RNF03", "Lenguaje incluyente", "Los textos deben evitar estereotipos y poder ser leídos por cualquier persona, sin importar su género."],
      ["RNF04", "Accesibilidad", "La interfaz debe cumplir como mínimo el nivel AA de las pautas WCAG 2.1: contraste suficiente entre texto y fondo, texto alternativo en las imágenes, letra legible y uso con teclado."],
    ],
  },
  {
    category: "Confiabilidad",
    requirements: [
      ["RNF05", "Disponibilidad", "La tienda debe estar disponible al menos el 98 % del tiempo cada mes, según el hosting que se elija (por definir)."],
      ["RNF06", "Conservación del carrito", "El carrito debe conservarse si la persona recarga o cierra la página por error."],
    ],
  },
  {
    category: "Seguridad",
    requirements: [
      ["RNF07", "Acceso del administrador", "Las funciones de administración solo deben estar disponibles para quien inicie sesión con usuario y contraseña; los clientes no deben poder acceder a ellas."],
      ["RNF08", "Protección de datos personales", "La tienda no debe pedir ni guardar datos de pago. Solo se usa la información necesaria para el pedido, que se envía por WhatsApp, conforme a la Ley 1581 de 2012 de protección de datos personales."],
      ["RNF09", "Conexión segura", "El sitio debe publicarse con HTTPS."],
    ],
  },
  {
    category: "Eficiencia",
    requirements: [
      ["RNF10", "Tiempo de carga", "La página de inicio debe cargar en menos de 3 segundos con una conexión móvil normal, con las imágenes optimizadas."],
      ["RNF11", "Capacidad", "La tienda debe atender sin demoras notorias al menos a 50 visitantes al mismo tiempo, un volumen acorde a un negocio en etapa inicial."],
      ["RNF12", "Modo degradado", "Si alguna función falla (por ejemplo, las imágenes), el catálogo y el botón de WhatsApp deben seguir funcionando."],
    ],
  },
  {
    category: "Portabilidad",
    requirements: [
      ["RNF13", "Dispositivos y navegadores", "El diseño debe adaptarse a celular, tableta y computador, y funcionar en las versiones recientes de Chrome, Firefox, Edge y Safari."],
    ],
  },
  {
    category: "Mantenibilidad",
    requirements: [
      ["RNF14", "Código ordenado", "El código debe organizarse en componentes de React reutilizables y con nombres claros, para facilitar los cambios."],
      ["RNF15", "Textos centralizados", "Los textos de la interfaz deben estar en un solo lugar, y no repetidos en cada componente, para poder cambiarlos sin tocar la lógica de la tienda."],
    ],
  },
  {
    category: "Soportabilidad y operatividad",
    requirements: [
      ["RNF16", "Publicación y operación", "La tienda debe poder publicarse en un servicio de hosting de bajo costo (por definir) y actualizarse sin herramientas complejas."],
      ["RNF17", "Soporte", "Durante el curso, el equipo atiende las dudas y los errores que reporte el cliente por WhatsApp o en las reuniones. El soporte posterior se acordará con el cliente."],
    ],
  },
]

const userRoles = [
  {
    id: "2.4.1",
    name: "Cliente",
    description: "Es la persona que visita la tienda para ver los productos y hacer un pedido. No necesita crear una cuenta. Puede explorar el catálogo, buscar y filtrar, ver el detalle de un producto, armar su carrito, confirmar el pedido por WhatsApp y consultar los datos de contacto. Puede ser cualquier persona de Colombia interesada en la ropa, el calzado y los accesorios de NKL, que probablemente entre desde el celular.",
  },
  {
    id: "2.4.2",
    name: "Administrador",
    description: "Es el propietario de NKL o la persona que él designe. Se encarga de mantener el catálogo al día: crear, editar y retirar productos, y marcar los que se agotan. Debe iniciar sesión con usuario y contraseña, y es el único con acceso a las funciones de administración. Este rol corresponde a los requisitos RF09 y RF10, de prioridad ideal.",
  },
  {
    id: "2.4.3",
    name: "WhatsApp (actor externo)",
    description: "No es una persona, sino el servicio por el que llegan a NKL los pedidos y los mensajes. La tienda no lo controla: solo abre la conversación con el mensaje del pedido ya escrito. La persona de NKL que atiende el chat confirma el pedido, el pago y la entrega.",
  },
]

function DataTable({ caption, headers, rows, minWidth = "min-w-[640px]" }) {
  return (
    <div className="min-w-0 overflow-x-auto border border-neutral-800">
      <table className={`w-full ${minWidth} text-left text-sm`}>
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-neutral-900 text-neutral-200">
          <tr>{headers.map((header) => <th key={header} scope="col" className="px-3 py-3 font-semibold">{header}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-neutral-800">
          {rows.map((row, index) => (
            <tr key={`${caption}-${index}`} className="align-top">
              {row.map((cell, cellIndex) => <td key={`${caption}-${index}-${cellIndex}`} className={`px-3 py-3 leading-relaxed ${cellIndex === 0 ? "font-medium text-white" : "text-neutral-300"}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ResearchHeading({ number, children }) {
  return (
    <div className="mb-6 border-b border-neutral-800 pb-4">
      <p className="text-xs font-semibold uppercase text-amber-400">{number}</p>
      <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">{children}</h2>
    </div>
  )
}

function ProjectResearch() {
  return (
    <>
      <section id="diseno" className="scroll-mt-24 py-10 sm:py-14">
        <ResearchHeading number="2">Diseño: Investigación y estrategia de contenido</ResearchHeading>
        <p className="max-w-4xl leading-relaxed text-neutral-300">
          Esta fase reúne lo que investigamos y definimos antes de diseñar la interfaz: cómo vamos a trabajar, qué necesita el cliente, qué debe hacer la tienda y quiénes la van a usar.
        </p>
        <nav aria-label="Secciones de diseño e investigación" className="mt-6 flex flex-wrap gap-2 text-sm">
          <a href="#ciclo" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Ciclo de vida</a>
          <a href="#investigacion" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Investigación</a>
          <a href="#requisitos" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Requisitos (ERS)</a>
          <a href="#usuarios" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Usuarios y roles</a>
          <a href="#casos-de-uso" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Casos de uso</a>
          <a href="#historias" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Historias</a>
          <a href="#clases" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Clases</a>
          <a href="#herramientas" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Herramientas</a>
          <a href="#arquitectura" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Arquitectura</a>
          <a href="#interfaz" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">IGU</a>
          <a href="#uiux" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">UI/UX</a>
          <a href="#investigacion-usuarios" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Usuarios</a>
          <a href="#voz-tono" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Voz y tono</a>
          <a href="#microcopias" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Microcopias</a>
          <a href="#formularios-mensajes" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Mensajes</a>
          <a href="#textos-largos" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-amber-400 hover:text-amber-400">Textos largos</a>
        </nav>
      </section>

      <section id="ciclo" className="scroll-mt-24 py-10 sm:py-14">
        <ResearchHeading number="2.1">Selección del ciclo de vida para las actividades</ResearchHeading>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="border-l-2 border-amber-400 bg-neutral-900/50 p-4">
            <h3 className="font-display text-xl uppercase text-white">Ciclo elegido</h3>
            <p className="mt-2 leading-relaxed text-neutral-300">Desarrollo iterativo e incremental, con prácticas ágiles inspiradas en Scrum.</p>
          </div>
          <div className="border-l-2 border-amber-400 bg-neutral-900/50 p-4">
            <h3 className="font-display text-xl uppercase text-white">Por qué</h3>
            <p className="mt-2 leading-relaxed text-neutral-300">El equipo es pequeño (tres personas), el cliente está cerca y puede opinar en cualquier momento, y los textos, las fotos y el catálogo pueden cambiar mientras avanzamos. Trabajar por entregas cortas permite mostrar algo funcionando, recibir comentarios y corregir a tiempo. Un ciclo en cascada exigiría tener todo definido desde el principio y haría costoso cualquier cambio.</p>
          </div>
        </div>
        <div className="mt-4 border border-neutral-800 p-4">
          <h3 className="font-display text-xl uppercase text-white">Cómo lo aplicamos</h3>
          <p className="mt-2 leading-relaxed text-neutral-300">El trabajo se divide en cuatro incrementos de una a dos semanas. Cada uno se reparte en el tablero de tareas y se revisa en la reunión semanal. El prototipo actual ya cubre buena parte de los incrementos 1 y 2; en esta fase se revisan y se ajustan con el contenido definido.</p>
        </div>
        <div className="mt-6">
          <DataTable caption="Incrementos del proyecto, entregables y revisiones" headers={["Incremento", "Qué se entrega", "Revisión"]} rows={increments} />
        </div>
      </section>

      <section id="investigacion" className="scroll-mt-24 py-10 sm:py-14">
        <ResearchHeading number="2.2">Entrevistas, revisión de documentos, etc.</ResearchHeading>
        <div className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-6">
          <h3 className="font-display text-2xl uppercase text-white">Entrevista al cliente</h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-xs font-semibold uppercase text-amber-400">Objetivo</dt><dd className="mt-1 text-sm leading-relaxed text-neutral-300">Conocer cómo vende NKL hoy, qué espera de la tienda en línea y qué tono quiere para sus textos.</dd></div>
            <div><dt className="text-xs font-semibold uppercase text-amber-400">Entrevistado</dt><dd className="mt-1 text-sm text-neutral-300">Nicolás Banderas Balanta, propietario de NKL.</dd></div>
            <div><dt className="text-xs font-semibold uppercase text-amber-400">Entrevistadores</dt><dd className="mt-1 text-sm text-neutral-300">Equipo de NKL Store.</dd></div>
            <div><dt className="text-xs font-semibold uppercase text-amber-400">Modalidad</dt><dd className="mt-1 text-sm leading-relaxed text-neutral-300">Conversación de 20 a 30 minutos, presencial o por videollamada. Las respuestas se anotan en el acta de la reunión.</dd></div>
          </dl>
          <h4 className="mt-6 mb-3 text-sm font-semibold uppercase text-neutral-200">Guion de preguntas</h4>
          <DataTable caption="Guion de entrevista al cliente" headers={["#", "Pregunta", "Para qué sirve"]} rows={interviewQuestions} minWidth="min-w-[760px]" />
        </div>

        <div className="mt-8">
          <h3 className="mb-4 font-display text-2xl uppercase text-white">Hallazgos hasta ahora</h3>
          <p className="mb-4 max-w-4xl leading-relaxed text-neutral-300">Con la información recopilada en la planificación (apartados 1.2 y 1.3), estos son los puntos clave y lo que significan para el contenido de la tienda:</p>
          <DataTable caption="Hallazgos de la planificación y sus implicaciones para el contenido" headers={["Hallazgo", "Qué implica para el contenido"]} rows={findings} />
        </div>

        <div className="mt-8">
          <h3 className="mb-4 font-display text-2xl uppercase text-white">Revisión de documentos y otras fuentes</h3>
          <DataTable caption="Fuentes revisadas, contenido y aportes al proyecto" headers={["Fuente", "Qué se revisa", "Qué aporta"]} rows={sources} minWidth="min-w-[760px]" />
        </div>
      </section>

      <section id="requisitos" className="scroll-mt-24 py-10 sm:py-14">
        <ResearchHeading number="2.3">Especificación de requisitos de software (ERS)</ResearchHeading>
        <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">
          Este apartado describe qué debe hacer la tienda (requisitos funcionales) y con qué calidad debe hacerlo (requisitos no funcionales). Los requisitos RF01 a RF08 corresponden al alcance definido en 1.3.6. Los requisitos RF09 y RF10 (gestión del catálogo por parte del administrador) son deseables y se desarrollarán si el tiempo lo permite.
        </p>

        <div>
          <h3 className="mb-4 font-display text-2xl uppercase text-white">2.3.1 Requisitos funcionales</h3>
          <DataTable caption="Resumen de los requisitos funcionales" headers={["Funcionalidad", "Descripción", "Usuario", "Tipo (esencial, ideal, opcional)"]} rows={functionalRequirements} minWidth="min-w-[900px]" />
        </div>

        <div className="mt-10">
          <h3 className="font-display text-2xl uppercase text-white">2.3.1.1 Clasificación de los requisitos funcionales</h3>
          <p className="mb-5 mt-2 max-w-4xl leading-relaxed text-neutral-300">Cada requisito se describe en un cuadro. Cuando un requisito principal tiene requisitos implícitos, se explican dentro de su descripción.</p>
          <div className="grid gap-3 lg:grid-cols-2">
            {functionalDetails.map((requirement) => (
              <article key={requirement.id} className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase text-amber-400">ID del requerimiento · {requirement.id}</p>
                    <h4 className="mt-1 font-display text-lg uppercase text-white">{requirement.name}</h4>
                  </div>
                  <span className="border border-neutral-700 px-2 py-1 text-xs text-neutral-200">Prioridad {requirement.priority}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">{requirement.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-2xl uppercase text-white">2.3.2 Requisitos no funcionales</h3>
          <p className="mb-6 mt-2 max-w-4xl leading-relaxed text-neutral-300">Los requisitos no funcionales describen las características de calidad de la tienda. Están agrupados por categoría y numerados de forma continua.</p>
          <div className="space-y-7">
            {nonFunctionalGroups.map((group) => (
              <div key={group.category}>
                <h4 className="mb-3 font-display text-xl uppercase text-amber-400">{group.category}</h4>
                <DataTable
                  caption={`Requisitos no funcionales: ${group.category}`}
                  headers={["Código – Nombre", "Descripción"]}
                  rows={group.requirements.map(([code, name, description]) => [`${code} – ${name}`, description])}
                  minWidth="min-w-[680px]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="usuarios" className="scroll-mt-24 py-10 sm:py-14">
        <ResearchHeading number="2.4">Usuarios – Roles</ResearchHeading>
        <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">La tienda tiene dos roles de usuario y se relaciona con un actor externo.</p>
        <div className="grid gap-4 lg:grid-cols-3">
          {userRoles.map((role) => (
            <article key={role.id} className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase text-amber-400">{role.id}</p>
              <h3 className="mt-1 font-display text-xl uppercase text-white">{role.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">{role.description}</p>
            </article>
          ))}
        </div>
      </section>

      <ProjectUseCases />
      <UserStories />
      <ProjectStructure />
      <ProjectInterface />
      <ProjectUXPlan />
      <ContentStyleGuide />
    </>
  )
}

export default ProjectResearch
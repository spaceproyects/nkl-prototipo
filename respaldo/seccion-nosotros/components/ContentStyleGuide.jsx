const voiceTraits = [
  ["Cercana", "Habla de «tú», como se habla en el local.", "«Escríbenos y te ayudamos con tu talla.»", "«Estimado cliente, le informamos que…»"],
  ["Clara", "Va al grano y dice las cosas como son.", "«Tu carrito está vacío.»", "«No se han encontrado artículos en el carrito de compras.»"],
  ["Con estilo", "Es juvenil y segura, sin exagerar.", "«Elige tu talla.»", "Jerga excesiva o chistes que no todos entienden."],
  ["Respetuosa e incluyente", "No presiona ni usa estereotipos.", "«Tú decides cómo combinarlo.»", "«¡Última oportunidad, no te lo pierdas!»"],
]

const toneSituations = [
  ["Bienvenida", "Cálido y breve", "«Te damos la bienvenida a NKL. Tu regla, tu estilo.»"],
  ["Explorar el catálogo", "Práctico y neutro", "«12 productos en Hombre»"],
  ["Acción completada", "Positivo y corto", "«Producto agregado a tu carrito.»"],
  ["Error o sin resultados", "Calmado y útil, sin culpar", "«No encontramos ese producto. Revisa cómo lo escribiste o explora las categorías.»"],
  ["Carrito vacío", "Amable, invita a seguir", "«Tu carrito está vacío. Explora la tienda y elige lo que te guste.»"],
  ["Pedido y pago", "Claro y transparente", "«Pagas y coordinas la entrega por WhatsApp. En esta página no se cobra nada.»"],
  ["Producto agotado", "Honesto y con salida", "«Agotado por ahora. Escríbenos para saber cuándo vuelve.»"],
  ["Eliminar (administrador)", "Cuidadoso y directo", "«¿Eliminar este producto? Esta acción no se puede deshacer.»"],
  ["Tareas de administración", "Funcional y breve", "«Producto guardado.»"],
]

const writingRules = [
  ["Tratamiento", "Hablar de «tú» en toda la tienda: «Tu carrito», «Elige tu talla».", "Mezclar «tú» y «usted»."],
  ["Frases cortas", "Máximo 20 palabras por frase y una sola idea.", "Frases largas con varias ideas y muchas comas."],
  ["Voz activa", "«Agregaste este producto a tu carrito.»", "«Este producto ha sido agregado al carrito.»"],
  ["Botones y enlaces", "Empezar con un verbo en infinitivo: «Agregar al carrito», «Enviar pedido por WhatsApp». ", "«Aceptar», «Enviar» a secas o «Clic aquí»."],
  ["Mayúsculas", "Solo la primera letra de la frase y los nombres propios. La tipografía Anton puede verse en mayúsculas por diseño, pero el texto se escribe normal.", "Escribir frases completas EN MAYÚSCULAS."],
  ["Signos", "Abrir y cerrar los signos de pregunta y de exclamación. Punto final en los mensajes de una o más frases.", "Más de un signo de exclamación seguido o puntos suspensivos. Punto final en títulos, botones y etiquetas."],
  ["Números y precios", "Precio con signo $ y punto de miles, sin decimales: $89.900. Cantidades con cifras: «2 productos». Fechas como «15 de octubre de 2026».", "«89900 pesos», «dos productos» en medio de una lista."],
  ["Emojis", "No se usan en la interfaz.", "Emojis en botones, errores o formularios."],
  ["Palabras en inglés", "Usar el término en español: «carrito», «pedido», «enviar pedido».", "«Cart», «checkout», «wishlist»."],
  ["Textos centralizados", "Todos los textos de la interfaz viven en un solo lugar del código, para cambiarlos sin tocar la lógica (RNF15).", "Textos repetidos dentro de cada componente."],
]

const vocabulary = [
  ["Carrito", "Bolsa, cesta, cart", "Es el nombre que se usa en todas las pantallas."],
  ["Pedido", "Orden, compra", "Es lo que el cliente envía a NKL por WhatsApp."],
  ["Talla", "Size, medida", "Siempre va acompañada de las tallas disponibles."],
  ["Agotado", "Sin stock, no disponible", "Es la insignia de un producto que ya no hay."],
  ["Quitar", "Eliminar, borrar", "Para el carrito y los filtros. «Eliminar» se reserva para borrar un producto del catálogo."],
  ["Escríbenos", "Contáctenos, comuníquese", "Para invitar a hablar por WhatsApp."],
  ["Iniciar sesión", "Login, loguearse", "Solo en la zona del administrador."],
  ["Producto", "Artículo, ítem", "Para hablar de cualquier prenda o accesorio."],
]

const navigationCopy = [
  ["Logo NKL", "NKL, con el eslogan «Tu regla, tu estilo» en el inicio", "El logo lleva siempre a Inicio. Texto alternativo: «NKL Store, ir al inicio»."],
  ["Menú principal", "Hombre | Mujer | Accesorios | Contacto", "Una sola palabra por opción y el mismo orden en todas las páginas."],
  ["Buscador", "Etiqueta: «Buscar productos». Ayuda en el campo: «Busca jeans, gorras o lociones»", "La etiqueta debe estar disponible para lectores de pantalla."],
  ["Carrito", "Tu carrito (2)", "Para lectores de pantalla: «Carrito, 2 productos»."],
  ["Migas de pan", "Inicio > Hombre > Jean negro", "El último elemento no es un enlace."],
  ["Título de cada página", "Hombre | NKL Store", "Formato: nombre de la página, barra y NKL Store. En el inicio: «NKL Store: ropa, calzado y accesorios»."],
  ["Pie de página", "Cómo comprar | Contacto | Tratamiento de datos", "Se acompaña de «NKL Store, Santander de Quilichao, Cauca»."],
]

const callsToAction = [
  ["Tarjeta de producto", "Ver detalle", "Se acompaña del nombre del producto para lectores de pantalla."],
  ["Ficha del producto", "Agregar al carrito", "Es el botón principal. Si falta elegir talla, se avisa antes de agregar."],
  ["Carrito", "Seguir comprando | Quitar | Enviar pedido por WhatsApp", "Solo «Enviar pedido por WhatsApp» es botón principal."],
  ["Filtros", "Filtrar | Quitar filtros | Ordenar por", "«Quitar filtros» aparece solo si hay filtros aplicados."],
  ["Contacto", "Escríbenos por WhatsApp", "Mismo texto en el botón flotante y en la página de contacto."],
  ["Inicio de sesión", "Ingresar", "Un solo botón y sin textos extra."],
  ["Administración", "Guardar producto | Cancelar | Eliminar producto | Cerrar sesión", "«Eliminar producto» siempre pide confirmación."],
]

const shortCopy = [
  ["Etiquetas de filtros", "Categoría | Talla | Color | Precio", "Una palabra y sin dos puntos."],
  ["Insignias de estado", "Agotado | Disponible", "Siempre con texto, no solo con color."],
  ["Totales del carrito", "Total: $179.800", "Se muestra siempre a la vista y con punto de miles."],
  ["Cantidad de resultados", "12 productos", "En singular cuando es uno: «1 producto»."],
  ["Texto alternativo de fotos", "Jean negro de corte recto, visto de frente", "Describe la prenda, sin empezar con «imagen de»."],
  ["Aviso del carrito", "El envío y el pago se acuerdan por WhatsApp.", "Aparece junto al total para que nadie espere pagar en la página."],
]

const formFields = [
  ["Datos del pedido", "Tu nombre", "Así te saludamos por WhatsApp.", "Sí"],
  ["Datos del pedido", "Comentarios para NKL", "Por ejemplo, si tienes dudas con la talla.", "No"],
  ["Carrito", "Cantidad", "Elige cuántas unidades quieres.", "Sí"],
  ["Inicio de sesión", "Usuario", "El que te dio NKL.", "Sí"],
  ["Inicio de sesión", "Contraseña", "Incluye la opción «Mostrar contraseña».", "Sí"],
]

const errorMessages = [
  ["Búsqueda sin resultados", "No encontramos productos para «jean azul». Revisa cómo lo escribiste o explora las categorías.", "Resultados de búsqueda"],
  ["Búsqueda con el campo vacío", "Escribe qué producto buscas.", "Debajo del buscador"],
  ["Filtros sin coincidencias", "Ningún producto cumple con estos filtros. Prueba con menos filtros o quítalos para ver todo.", "Lista de productos"],
  ["Talla sin elegir", "Elige una talla para agregar este producto al carrito.", "Ficha del producto"],
  ["Nombre sin escribir al enviar el pedido", "Escribe tu nombre para enviar el pedido.", "Debajo del campo"],
  ["Enviar con el carrito vacío", "Tu carrito está vacío. Agrega un producto para enviar tu pedido.", "Carrito"],
  ["WhatsApp no se abre", "No pudimos abrir WhatsApp. Revisa que esté instalado e intenta de nuevo.", "Resumen del pedido"],
  ["Los productos no cargan", "No pudimos cargar los productos. Recarga la página en unos minutos o escríbenos por WhatsApp.", "Catálogo"],
  ["Inicio de sesión incorrecto", "Usuario o contraseña incorrectos. Revisa tus datos e intenta de nuevo.", "Inicio de sesión"],
  ["Inicio de sesión con campos vacíos", "Escribe tu usuario y tu contraseña.", "Inicio de sesión"],
  ["Entrar a la administración sin sesión", "Inicia sesión para entrar a esta sección.", "Inicio de sesión"],
  ["Precio con letras o signos", "Escribe el precio solo con números, por ejemplo 89900.", "Formulario de producto"],
  ["Foto muy pesada", "La foto pesa demasiado. Sube una imagen de menos de 2 MB.", "Formulario de producto"],
]

const statusMessages = [
  ["Producto agregado", "Producto agregado a tu carrito.", "Cerca del botón y en el carrito"],
  ["Producto quitado", "Quitaste el producto de tu carrito.", "Carrito"],
  ["Pedido listo para enviar", "Tu pedido está listo. Lo enviamos por WhatsApp para confirmar el pago y la entrega.", "Resumen del pedido"],
  ["Producto guardado", "Producto guardado.", "Panel de productos"],
  ["Producto marcado como agotado", "Producto marcado como agotado.", "Panel de productos"],
  ["Producto eliminado", "Producto eliminado.", "Panel de productos"],
  ["Sesión cerrada", "Cerraste sesión.", "Inicio de sesión"],
  ["Carrito vacío", "Tu carrito está vacío. Explora la tienda y elige lo que te guste. Botón: «Ver productos».", "Carrito"],
  ["Categoría sin productos", "Pronto tendremos más productos en esta categoría. Mientras tanto, explora las otras.", "Categoría"],
  ["Confirmar eliminación", "Título: «¿Eliminar este producto?». Texto: «Esta acción no se puede deshacer.». Botones: «Eliminar producto» y «Cancelar».", "Ventana de confirmación"],
]

const productFormFields = [
  ["Nombre", "Nombre del producto", "Como lo verá el cliente. Por ejemplo: Jean negro de corte recto.", "Sí"],
  ["Categoría", "Categoría", "Elige Hombre, Mujer o Accesorios.", "Sí"],
  ["Descripción", "Descripción", "Cuenta el material, cómo queda y cómo cuidarlo, en 2 o 3 frases.", "Sí"],
  ["Precio", "Precio en pesos", "Escríbelo solo con números. Por ejemplo: 89900.", "Sí"],
  ["Tallas", "Tallas disponibles", "Marca las tallas que tienes.", "Sí"],
  ["Color", "Color", "Por ejemplo: negro.", "No"],
  ["Fotos", "Fotos", "Sube de 1 a 4 fotos de menos de 2 MB cada una.", "Sí"],
  ["Texto alternativo", "Descripción de la foto", "Cuenta qué se ve, para quienes no pueden ver la imagen. Por ejemplo: Jean negro de corte recto, visto de frente.", "Sí"],
  ["Disponibilidad", "¿Está disponible?", "Desactívalo cuando se agote.", "Sí"],
]

function StyleTable({ caption, headers, rows, minWidth = "min-w-[700px]" }) {
  return (
    <div className="min-w-0 overflow-x-auto border border-neutral-800">
      <table className={`w-full ${minWidth} text-left text-sm`}>
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-neutral-900 text-neutral-200"><tr>{headers.map((header) => <th key={header} scope="col" className="px-3 py-3 font-semibold">{header}</th>)}</tr></thead>
        <tbody className="divide-y divide-neutral-800">
          {rows.map((row, rowIndex) => <tr key={`${caption}-${rowIndex}`} className="align-top">{row.map((cell, cellIndex) => <td key={`${caption}-${rowIndex}-${cellIndex}`} className={`px-3 py-3 leading-relaxed ${cellIndex === 0 ? "font-medium text-white" : "text-neutral-300"}`}>{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  )
}

function StyleHeading({ number, children }) {
  return (
    <div className="mb-6 border-b border-neutral-800 pb-4">
      <p className="text-xs font-semibold uppercase text-amber-400">{number}</p>
      <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">{children}</h2>
    </div>
  )
}

function ContentStyleGuide() {
  return (
    <>
      <section id="voz-tono" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <StyleHeading number="2.12.5">Estrategia de voz y adaptación del tono</StyleHeading>
        <p className="mb-5 max-w-4xl leading-relaxed text-neutral-300">La voz de NKL es la forma de ser de la marca y se mantiene siempre. Parte de su eslogan, «Tu regla, tu estilo»: la tienda habla como una persona cercana que respeta el estilo de cada cliente. Lo que cambia según la situación es el tono.</p>
        <h3 className="mb-4 font-display text-2xl uppercase text-white">Voz de la marca</h3>
        <StyleTable caption="Atributos de la voz de marca NKL" headers={["Atributo", "Qué significa", "Así suena", "Así no debe sonar"]} rows={voiceTraits} minWidth="min-w-[900px]" />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Tono según la situación</h3>
        <StyleTable caption="Tono de voz y ejemplo por situación" headers={["Situación", "Tono", "Ejemplo"]} rows={toneSituations} minWidth="min-w-[800px]" />
      </section>

      <section id="manual-estilo" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <StyleHeading number="2.12.6">Manual de estilo de redacción UX</StyleHeading>
        <p className="mb-5 max-w-4xl leading-relaxed text-neutral-300">El manual de estilo reúne las reglas para que todos los textos de la tienda suenen igual, sin importar quién los escriba. Lo usa el equipo en el contenido, en el código y en la documentación.</p>
        <h3 className="mb-4 font-display text-2xl uppercase text-white">Reglas de redacción</h3>
        <StyleTable caption="Reglas de redacción: qué hacer y qué evitar" headers={["Regla", "Hacer", "Evitar"]} rows={writingRules} minWidth="min-w-[900px]" />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Vocabulario de NKL</h3>
        <StyleTable caption="Vocabulario preferido y términos a evitar" headers={["Usamos", "No usamos", "Nota"]} rows={vocabulary} minWidth="min-w-[800px]" />
      </section>

      <section id="microcopias" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <StyleHeading number="2.12.7">Microcopias, navegación y etiquetado (textos cortos)</StyleHeading>
        <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">Las microcopias son los textos cortos de la interfaz: menús, botones, etiquetas y avisos. Cada una debe entenderse de un vistazo, también desde el celular.</p>
        <h3 className="mb-4 font-display text-2xl uppercase text-white">Navegación y etiquetado</h3>
        <StyleTable caption="Textos de navegación y etiquetado" headers={["Elemento", "Texto", "Regla o nota"]} rows={navigationCopy} minWidth="min-w-[820px]" />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Botones y llamadas a la acción</h3>
        <StyleTable caption="Textos para botones y llamadas a la acción" headers={["Dónde", "Texto", "Regla o nota"]} rows={callsToAction} minWidth="min-w-[800px]" />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Otros textos cortos</h3>
        <StyleTable caption="Etiquetas, insignias, totales y otros textos cortos" headers={["Elemento", "Texto", "Regla o nota"]} rows={shortCopy} minWidth="min-w-[800px]" />
      </section>

      <section id="formularios-mensajes" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <StyleHeading number="2.12.8">Formularios, mensajes de error y confirmación</StyleHeading>
        <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">Todos los mensajes siguen una misma fórmula: qué pasó + qué puede hacer la persona. No usan códigos técnicos, no culpan a la persona y no se escriben en mayúsculas. Los mensajes de error aparecen junto al campo o la acción que los causó y se anuncian a los lectores de pantalla.</p>
        <h3 className="mb-4 font-display text-2xl uppercase text-white">Campos de los formularios</h3>
        <StyleTable caption="Campos, etiquetas, ayudas y obligatoriedad de los formularios" headers={["Formulario", "Etiqueta", "Texto de ayuda", "Obligatorio"]} rows={formFields} minWidth="min-w-[800px]" />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Mensajes de error</h3>
        <StyleTable caption="Mensajes de error y ubicación en la interfaz" headers={["Situación", "Mensaje", "Dónde aparece"]} rows={errorMessages} minWidth="min-w-[850px]" />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Mensajes de confirmación y de estado</h3>
        <StyleTable caption="Mensajes de confirmación y estado de la tienda" headers={["Situación", "Mensaje", "Dónde aparece"]} rows={statusMessages} minWidth="min-w-[850px]" />
      </section>

      <section id="textos-largos" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <StyleHeading number="2.12.9">Instrucciones y formularios (textos largos)</StyleHeading>
        <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">Estos son los textos más largos de la tienda. Siguen las reglas del manual de estilo y, además, usan títulos que describen el contenido, párrafos de máximo tres líneas, pasos numerados y la información más importante al comienzo.</p>
        <h3 className="mb-4 font-display text-2xl uppercase text-white">Instrucciones y textos de ayuda</h3>

        <div className="grid gap-3">
          <article className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase text-amber-400">Página «Cómo comprar» · Enlace en el pie de página</p>
            <h4 className="mt-1 font-display text-xl uppercase text-white">Cómo comprar en NKL</h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">Comprar en NKL es sencillo y no necesitas crear una cuenta. Así funciona:</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-neutral-300">
              <li><strong className="text-white">Explora.</strong> Elige una categoría (Hombre, Mujer o Accesorios) o busca el producto por su nombre.</li>
              <li><strong className="text-white">Elige tu talla.</strong> Abre el producto, mira las fotos y la descripción, y selecciona tu talla.</li>
              <li><strong className="text-white">Agrega al carrito.</strong> Puedes seguir comprando y cambiar las cantidades cuando quieras.</li>
              <li><strong className="text-white">Envía tu pedido por WhatsApp.</strong> Revisa el resumen, escribe tu nombre y presiona «Enviar pedido por WhatsApp». Se abrirá una conversación con NKL con tu pedido ya escrito.</li>
              <li><strong className="text-white">Confirma con NKL.</strong> Te respondemos por WhatsApp para confirmar tu pedido, acordar el pago y coordinar la entrega.</li>
            </ol>
            <p className="mt-3 text-sm font-medium leading-relaxed text-amber-400">En esta página no se hace ningún pago. El pago y la entrega se acuerdan con NKL por WhatsApp.</p>
          </article>

          <article className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase text-amber-400">Resumen del pedido · Antes de abrir WhatsApp</p>
            <h4 className="mt-1 font-display text-xl uppercase text-white">Revisa tu pedido antes de enviarlo</h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">Este es el resumen de lo que elegiste. Cuando presiones «Enviar pedido por WhatsApp», se abrirá una conversación con NKL. Allí confirmamos tu pedido, acordamos el pago y coordinamos la entrega. En esta página no se cobra nada.</p>
          </article>

          <article className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase text-amber-400">Ayuda de tallas · Junto al selector de talla</p>
            <h4 className="mt-1 font-display text-xl uppercase text-white">¿No estás seguro de tu talla?</h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">Escríbenos por WhatsApp y te ayudamos a elegirla.</p>
          </article>

          <article className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase text-amber-400">Pago, entrega y cambios · Página «Cómo comprar» y Contacto</p>
            <h4 className="mt-1 font-display text-xl uppercase text-white">Pago, entrega y cambios</h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">El pago y la entrega se acuerdan por WhatsApp con NKL. Si necesitas cambiar un producto, escríbenos y lo revisamos juntos.</p>
          </article>

          <article className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase text-amber-400">Sobre NKL · Página de inicio o Contacto</p>
            <h4 className="mt-1 font-display text-xl uppercase text-white">Sobre NKL</h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">NKL es una tienda de moda de Santander de Quilichao, Cauca. Tenemos ropa, calzado y accesorios para hombre y mujer, y creemos que cada persona define su propio estilo. Tu regla, tu estilo.</p>
          </article>

          <article className="border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase text-amber-400">Tratamiento de datos · Pie de página</p>
            <h4 className="mt-1 font-display text-xl uppercase text-white">Tratamiento de datos</h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">Solo usamos tu nombre y los datos de tu pedido para atenderte por WhatsApp. No pedimos ni guardamos datos de pago. Tratamos tu información según la Ley 1581 de 2012 de protección de datos personales.</p>
          </article>
        </div>

        <p className="mt-5 border-l-2 border-amber-400 pl-4 text-sm leading-relaxed text-neutral-300">Las condiciones concretas de entrega y cambios (plazos y costos) se confirmarán con el cliente antes de publicar el texto «Pago, entrega y cambios».</p>

        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Formulario de producto (administrador)</h3>
        <StyleTable caption="Campos del formulario de producto para administración" headers={["Campo", "Etiqueta", "Texto de ayuda", "Obligatorio"]} rows={productFormFields} minWidth="min-w-[850px]" />
        <p className="mt-4 text-sm leading-relaxed text-neutral-300">Botones: «Guardar producto» y «Cancelar». Al guardar, el sistema muestra «Producto guardado.»</p>
      </section>
    </>
  )
}

export default ContentStyleGuide
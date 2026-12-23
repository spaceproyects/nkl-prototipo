const stories = [
  {
    id: "HU 1",
    name: "Explorar catálogo por categorías",
    weight: 3,
    role: "Yo como Cliente",
    functionality: "Deseo ver los productos organizados en Hombre, Mujer y Accesorios",
    result: "Para encontrar rápido el tipo de prenda que me interesa.",
    flow: [
      "El cliente entra a la tienda.",
      "El sistema muestra la página de inicio con las categorías Hombre, Mujer y Accesorios.",
      "El cliente elige una categoría.",
      "El sistema muestra la lista de productos con foto, nombre y precio.",
    ],
    criteria: [
      ["1", "Categorías visibles", "Si el cliente está en la página de inicio", "Cuando la página termina de cargar", "Se muestran las tres categorías en el menú y en el inicio."],
      ["2", "Lista de productos", "Si el cliente elige una categoría", "Cuando hace clic en el nombre de la categoría", "Se muestran los productos de esa categoría con foto, nombre y precio."],
      ["3", "Categoría sin productos", "Si la categoría no tiene productos disponibles", "Cuando el cliente la elige", "Se muestra un mensaje que lo explica y sugiere explorar otra categoría."],
    ],
  },
  {
    id: "HU 2",
    name: "Buscar productos",
    weight: 3,
    role: "Yo como Cliente",
    functionality: "Deseo buscar un producto escribiendo su nombre o una palabra clave",
    result: "Para llegar directo a lo que quiero sin recorrer todo el catálogo.",
    flow: [
      "El cliente escribe en el campo de búsqueda del encabezado.",
      "El cliente presiona Enter o el botón «Buscar».",
      "El sistema muestra los productos que coinciden con lo escrito.",
    ],
    criteria: [
      ["1", "Búsqueda con resultados", "Si hay productos que coinciden con lo escrito", "Cuando el cliente envía la búsqueda", "Se muestra la lista de resultados y cuántos se encontraron."],
      ["2", "Búsqueda sin resultados", "Si ningún producto coincide", "Cuando el cliente envía la búsqueda", "Se muestra un mensaje que lo explica y sugiere revisar la escritura o explorar las categorías."],
      ["3", "Campo vacío", "Si el campo de búsqueda está vacío", "Cuando el cliente presiona «Buscar»", "No se hace la búsqueda y se pide escribir qué producto busca."],
    ],
  },
  {
    id: "HU 3",
    name: "Filtrar productos",
    weight: 5,
    role: "Yo como Cliente",
    functionality: "Deseo filtrar los productos por categoría, talla, color y precio",
    result: "Para ver solo los productos que me sirven.",
    flow: [
      "El cliente está viendo una lista de productos.",
      "El cliente elige uno o más filtros.",
      "El sistema actualiza la lista e indica cuántos productos coinciden.",
      "El cliente puede quitar los filtros con un solo clic.",
    ],
    criteria: [
      ["1", "Filtro aplicado", "Si hay productos que cumplen el filtro", "Cuando el cliente elige un filtro", "La lista se actualiza y muestra cuántos productos coinciden."],
      ["2", "Sin coincidencias", "Si ningún producto cumple los filtros elegidos", "Cuando el cliente aplica los filtros", "Se muestra un mensaje claro y un botón para quitar los filtros."],
      ["3", "Quitar filtros", "Si hay filtros aplicados", "Cuando el cliente presiona «Quitar filtros»", "Se muestra de nuevo la lista completa."],
    ],
  },
  {
    id: "HU 4",
    name: "Ver detalle del producto",
    weight: 3,
    role: "Yo como Cliente",
    functionality: "Deseo ver la información completa de un producto",
    result: "Para decidir si quiero comprarlo.",
    flow: [
      "El cliente elige un producto de la lista.",
      "El sistema abre la ficha con nombre, fotos, descripción, precio y tallas.",
      "El cliente elige su talla y puede agregar el producto al carrito.",
    ],
    criteria: [
      ["1", "Ficha completa", "Si el producto está disponible", "Cuando el cliente lo elige en la lista", "Se muestran nombre, fotos, descripción, precio y tallas o variantes disponibles."],
      ["2", "Producto agotado", "Si el producto está agotado", "Cuando el cliente abre su ficha", "La ficha lo indica y el botón para agregar no está disponible."],
      ["3", "Talla sin elegir", "Si el producto tiene tallas y no se eligió ninguna", "Cuando el cliente presiona «Agregar al carrito»", "Se pide elegir una talla antes de agregar el producto."],
    ],
  },
  {
    id: "HU 5",
    name: "Gestionar carrito de compras",
    weight: 5,
    role: "Yo como Cliente",
    functionality: "Deseo agregar productos al carrito, cambiar las cantidades y quitarlos",
    result: "Para armar mi pedido a mi manera.",
    flow: [
      "El cliente agrega un producto desde su ficha.",
      "El sistema confirma «Producto agregado» y actualiza el contador del carrito.",
      "El cliente abre el carrito.",
      "El sistema muestra los productos, las cantidades y el total.",
      "El cliente cambia cantidades o quita productos.",
    ],
    criteria: [
      ["1", "Agregar producto", "Si el producto está disponible y se eligió talla", "Cuando el cliente presiona «Agregar al carrito»", "Se agrega el producto, aparece un mensaje de confirmación y el contador del carrito aumenta."],
      ["2", "Cambiar cantidad", "Si el producto está en el carrito", "Cuando el cliente cambia la cantidad", "El total se recalcula al instante."],
      ["3", "Quitar producto", "Si el producto está en el carrito", "Cuando el cliente presiona «Quitar»", "El producto sale del carrito y el total se actualiza."],
      ["4", "Carrito vacío", "Si el carrito no tiene productos", "Cuando el cliente abre el carrito", "Se avisa que está vacío y se sugiere seguir explorando la tienda."],
      ["5", "Carrito conservado", "Si el carrito tiene productos", "Cuando el cliente recarga o cierra la página por error y vuelve", "Los productos siguen en el carrito (RNF06)."],
    ],
  },
  {
    id: "HU 6",
    name: "Confirmar pedido por WhatsApp",
    weight: 8,
    role: "Yo como Cliente",
    functionality: "Deseo enviar mi pedido a NKL por WhatsApp",
    result: "Para que la tienda lo confirme y acordemos el pago y la entrega.",
    flow: [
      "El cliente revisa su carrito y presiona «Enviar pedido por WhatsApp».",
      "El sistema muestra el resumen del pedido y explica que el pago y la entrega se acuerdan por WhatsApp.",
      "El cliente escribe su nombre y confirma.",
      "El sistema abre WhatsApp con el mensaje del pedido listo para enviar al número de NKL.",
    ],
    criteria: [
      ["1", "Pedido listo", "Si el carrito tiene productos y el cliente escribió su nombre", "Cuando el cliente confirma el pedido", "Se abre WhatsApp con el resumen (productos, cantidades, tallas y total)."],
      ["2", "Aviso de pago", "Si el cliente va a enviar el pedido", "Antes de abrir WhatsApp", "Se explica que en la página no se paga y que el pago y la entrega se acuerdan por WhatsApp."],
      ["3", "Nombre sin escribir", "Si el campo de nombre está vacío", "Cuando el cliente presiona el botón de confirmar", "Se muestra un mensaje que pide el nombre y no se abre WhatsApp."],
      ["4", "Carrito vacío", "Si el carrito no tiene productos", "Cuando el cliente intenta enviar el pedido", "El botón no está activo y se sugiere agregar productos."],
    ],
  },
  {
    id: "HU 7",
    name: "Consultar información y contacto de la tienda",
    weight: 2,
    role: "Yo como Cliente",
    functionality: "Deseo ver los datos de contacto y la ubicación de NKL, y escribirles por WhatsApp",
    result: "Para resolver mis dudas o visitar el local.",
    flow: [
      "El cliente entra a «Contacto» o presiona el botón de WhatsApp.",
      "El sistema muestra los datos de contacto y la ubicación del local en Santander de Quilichao.",
      "El cliente presiona «Escríbenos por WhatsApp» y se abre la conversación con NKL.",
    ],
    criteria: [
      ["1", "Datos visibles", "Si el cliente entra a la página de contacto", "Cuando la página termina de cargar", "Se muestran los datos de contacto y la ubicación del local."],
      ["2", "Botón de WhatsApp", "Si el cliente está en una de las páginas principales", "Cuando presiona el botón de WhatsApp", "Se abre una conversación con NKL."],
    ],
  },
  {
    id: "HU 8",
    name: "Entender los mensajes del sistema",
    weight: 5,
    role: "Yo como Cliente o Administrador",
    functionality: "Deseo recibir mensajes cortos y claros que me digan qué pasó y qué hacer",
    result: "Para no perderme ni cometer errores al usar la tienda.",
    flow: [
      "La persona hace una acción (agregar, buscar, enviar, iniciar sesión).",
      "El sistema responde con un mensaje de confirmación, de error o de ayuda.",
      "La persona entiende qué pasó y cuál es el siguiente paso.",
    ],
    criteria: [
      ["1", "Confirmación", "Si la acción se completó", "Cuando la acción termina", "Un mensaje corto confirma lo que pasó, por ejemplo «Producto agregado»."],
      ["2", "Error", "Si la acción no se pudo completar", "Cuando ocurre el error", "Un mensaje en lenguaje cotidiano explica qué pasó y qué hacer, sin culpar a la persona."],
      ["3", "Sin contenido", "Si no hay nada que mostrar (sin resultados o carrito vacío)", "Cuando la persona llega a esa pantalla", "El mensaje orienta con una sugerencia para continuar."],
      ["4", "Tono de la marca", "Si se muestra cualquier mensaje", "En toda la tienda", "El mensaje sigue la estrategia de voz y el manual de estilo (2.12.5 y 2.12.6)."],
    ],
  },
  {
    id: "HU 9",
    name: "Gestionar catálogo de productos",
    weight: 8,
    role: "Yo como Administrador",
    functionality: "Deseo crear, editar, marcar como agotados y eliminar productos",
    result: "Para mantener el catálogo al día sin depender del equipo de desarrollo.",
    flow: [
      "El administrador inicia sesión (HU 10).",
      "El sistema muestra la lista de productos.",
      "El administrador elige crear, editar, marcar como agotado o eliminar.",
      "El sistema pide los datos o la confirmación y guarda el cambio.",
      "El cambio se ve en el catálogo que ve el cliente.",
    ],
    criteria: [
      ["1", "Crear producto", "Si los datos obligatorios están completos", "Cuando el administrador presiona «Guardar producto»", "El producto se crea y aparece en el catálogo."],
      ["2", "Datos incompletos", "Si falta algún dato obligatorio", "Cuando el administrador presiona «Guardar producto»", "Un mensaje indica qué dato falta y el producto no se guarda."],
      ["3", "Marcar como agotado", "Si el producto está disponible", "Cuando el administrador lo marca como agotado", "El cliente ve el producto como agotado y no puede agregarlo al carrito."],
      ["4", "Eliminar producto", "Si el administrador elige eliminar un producto", "Cuando presiona «Eliminar producto»", "Se pide confirmación antes de borrarlo."],
    ],
  },
  {
    id: "HU 10",
    name: "Iniciar sesión como administrador",
    weight: 3,
    role: "Yo como Administrador",
    functionality: "Deseo iniciar sesión con usuario y contraseña",
    result: "Para acceder a las funciones de administración.",
    flow: [
      "El administrador entra a la página de inicio de sesión.",
      "El sistema muestra el formulario de inicio de sesión.",
      "El administrador escribe su usuario y su contraseña.",
      "El sistema valida los datos y permite el ingreso al panel de productos.",
    ],
    criteria: [
      ["1", "Ingreso exitoso", "Si el usuario y la contraseña son correctos", "Cuando se presiona el botón «Ingresar»", "Se permite el ingreso al panel y se muestra el nombre del usuario."],
      ["2", "Ingreso fallido", "Si alguno de los datos no es correcto", "Cuando se presiona el botón «Ingresar»", "Se muestra un mensaje claro que no revela cuál de los dos datos falló."],
      ["3", "Campos vacíos", "Si falta el usuario o la contraseña", "Cuando se presiona el botón «Ingresar»", "Se muestra un mensaje que pide completar ambos campos."],
      ["4", "Acceso sin sesión", "Si la persona no ha iniciado sesión", "Cuando intenta entrar a la gestión del catálogo", "Se lleva a la pantalla de inicio de sesión (RNF07)."],
    ],
  },
]

function UserStories() {
  return (
    <section id="historias" className="scroll-mt-24 py-10 sm:py-14">
      <div className="mb-6 border-b border-neutral-800 pb-4">
        <p className="text-xs font-semibold uppercase text-amber-400">2.6</p>
        <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">Historias de usuario</h2>
      </div>
      <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">
        Las historias de usuario cuentan, con palabras sencillas, qué necesita hacer cada persona en la tienda y cómo sabremos que quedó bien hecho. Hay una historia por cada requisito funcional (RF01 a RF10). El peso es una estimación relativa del esfuerzo: 1 es muy poco trabajo y 8 es bastante. Las historias HU 9 y HU 10 corresponden a requisitos de prioridad ideal.
      </p>

      <div className="space-y-3">
        {stories.map((story) => (
          <details key={story.id} open className="group border border-neutral-800 bg-neutral-900/30 open:bg-neutral-900/50">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-4 marker:hidden sm:px-5">
              <span>
                <span className="mr-2 text-xs font-semibold uppercase text-amber-400">{story.id}</span>
                <span className="font-display text-lg uppercase text-white">{story.name}</span>
              </span>
              <span className="border border-neutral-700 px-2 py-1 text-xs text-neutral-300">Peso {story.weight}</span>
            </summary>
            <div className="border-t border-neutral-800 px-4 pb-5 pt-4 sm:px-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div><h3 className="text-xs font-semibold uppercase text-amber-400">Rol</h3><p className="mt-1 text-sm text-neutral-200">{story.role}</p></div>
                <div><h3 className="text-xs font-semibold uppercase text-amber-400">Funcionalidad</h3><p className="mt-1 text-sm leading-relaxed text-neutral-200">{story.functionality}</p></div>
                <div><h3 className="text-xs font-semibold uppercase text-amber-400">Resultado</h3><p className="mt-1 text-sm leading-relaxed text-neutral-200">{story.result}</p></div>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-lg uppercase text-white">Flujo normal</h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-neutral-300">
                  {story.flow.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>

              <div className="mt-5">
                <h3 className="mb-3 font-display text-lg uppercase text-white">Criterios de aceptación</h3>
                <div className="min-w-0 overflow-x-auto border border-neutral-800">
                  <table className="w-full min-w-[850px] text-left text-sm">
                    <caption className="sr-only">Criterios de aceptación de {story.id}: {story.name}</caption>
                    <thead className="bg-neutral-950 text-neutral-200">
                      <tr>
                        {["#", "Criterio", "Condición", "Acción", "Resultado"].map((heading) => <th key={heading} scope="col" className="px-3 py-3 font-semibold">{heading}</th>)}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                      {story.criteria.map((criterion) => (
                        <tr key={`${story.id}-${criterion[0]}`} className="align-top">
                          {criterion.map((value, index) => <td key={`${story.id}-${criterion[0]}-${index}`} className={`px-3 py-3 leading-relaxed ${index < 2 ? "font-medium text-white" : "text-neutral-300"}`}>{value}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

export default UserStories
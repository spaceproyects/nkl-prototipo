const interfaces = [
  ["Inicio", "Página de entrada. Muestra el logo, el eslogan, el buscador, las categorías, algunos productos destacados y el botón de WhatsApp.", "Cliente", "RF01, RF07"],
  ["Categoría (Hombre, Mujer y Accesorios)", "Lista de productos de la categoría, con foto, nombre y precio, y los filtros para acotarla.", "Cliente", "RF01, RF03"],
  ["Resultados de búsqueda", "Muestra los productos que coinciden con lo escrito, cuántos son y un mensaje de ayuda si no hay ninguno.", "Cliente", "RF02, RF08"],
  ["Detalle del producto", "Ficha con nombre, fotos, descripción, precio, selector de talla y botón para agregar al carrito.", "Cliente", "RF04, RF05"],
  ["Carrito", "Lista de los productos elegidos, con cantidades, opción de quitar y total. Si está vacío, lo avisa y sugiere seguir explorando.", "Cliente", "RF05"],
  ["Resumen y envío del pedido", "Muestra el resumen final, pide el nombre del cliente, explica cómo se paga y abre WhatsApp con el mensaje listo.", "Cliente", "RF06, RF08"],
  ["Contacto y ubicación", "Datos de contacto, ubicación del local en Santander de Quilichao y botón para escribir por WhatsApp.", "Cliente", "RF07"],
  ["Inicio de sesión", "Formulario con usuario y contraseña para entrar a la administración.", "Administrador", "RF10"],
  ["Panel de productos", "Lista de productos con las acciones crear, editar, marcar como agotado y eliminar.", "Administrador", "RF09"],
  ["Formulario de producto", "Formulario para crear o editar un producto (nombre, categoría, descripción, precio, tallas, fotos y disponibilidad).", "Administrador", "RF09"],
]

const journey = [
  ["1. Descubrir", "Entra a la tienda desde el celular, por un enlace o por redes.", "Qué vende NKL y cómo moverse: «Tu regla, tu estilo», categorías claras.", "Inicio"],
  ["2. Elegir", "Explora, busca y filtra hasta encontrar un producto que le gusta.", "Nombres claros, precios visibles, tallas disponibles y estado del producto.", "Categoría, búsqueda y detalle"],
  ["3. Armar el pedido", "Agrega productos al carrito y revisa las cantidades.", "Confirmación de cada acción y el total siempre a la vista.", "Carrito"],
  ["4. Enviar el pedido", "Revisa el resumen, escribe su nombre y lo envía por WhatsApp.", "Una explicación clara de que no se paga en la página y de qué pasa después.", "Resumen y envío del pedido"],
  ["5. Confirmar con NKL", "Conversa con la tienda para confirmar el pago y la entrega.", "Un mensaje de pedido bien armado, que NKL entienda a la primera.", "WhatsApp"],
]

const researchMethods = [
  ["Entrevista al propietario (2.2)", "Nicolás Banderas Balanta, dueño de NKL.", "Cómo vende hoy, qué espera de la tienda, qué tono quiere y qué palabras usa o evita.", "Antes del diseño"],
  ["Encuesta corta en línea", "Entre 10 y 15 personas que podrían comprar en NKL.", "Cómo compran ropa en línea, desde qué dispositivo y qué dudas tienen.", "Antes de los wireframes"],
  ["Preguntas frecuentes de la tienda", "Mensajes y preguntas que NKL ya recibe de sus clientes.", "Qué dudas se repiten (tallas, precios, envíos, cambios) para responderlas en los textos.", "Antes de escribir los textos largos"],
  ["Revisión de tiendas similares", "Tiendas de moda en línea.", "Cómo nombran las categorías, los filtros y los mensajes.", "Antes del diseño"],
  ["Prueba de usabilidad (4.6)", "Cinco personas con el prototipo.", "Si encuentran un producto, arman el pedido y entienden los mensajes sin ayuda.", "Con el prototipo listo"],
]

const surveyQuestions = [
  ["1", "¿Con qué frecuencia compras ropa, calzado o accesorios en línea?", "Saber si están acostumbrados a comprar por internet."],
  ["2", "¿Desde qué dispositivo sueles comprar: celular, tableta o computador?", "Confirmar que el diseño debe pensarse primero para celular."],
  ["3", "¿Qué te da más confianza al comprar en una tienda en línea?", "Definir qué información mostrar y cómo explicar el pago."],
  ["4", "¿Qué dudas tienes antes de comprar ropa por internet?", "Anticipar preguntas y escribir textos de ayuda."],
  ["5", "¿Cómo prefieres hacer tu pedido: por la página, por WhatsApp o en el local?", "Validar el pedido por WhatsApp."],
  ["6", "¿Qué palabras te gustan o te molestan en los textos de una tienda?", "Armar el vocabulario de la marca."],
]

const personas = [
  ["Camila, compradora desde el celular", "Joven que sigue la moda en redes y compra desde el celular. Vive en Santander de Quilichao o cerca.", "Fotos claras, precios visibles, filtro por talla y un pedido rápido por WhatsApp, el canal que ya usa."],
  ["Andrés, comprador con poco tiempo", "Adulto que trabaja, compra pocas veces y casi no compra en línea.", "Pasos simples para comprar, textos sin términos técnicos y la seguridad de que no paga en la página."],
  ["Laura, compra un regalo", "Persona que compra para alguien más y no conoce su talla ni su gusto.", "Buscar por tipo de producto (lociones, gorras, accesorios), ayuda con las tallas y un canal para preguntar."],
  ["Administrador de NKL", "El dueño o la persona que él designe. Actualiza el catálogo y no es experto en tecnología.", "Formularios con etiquetas claras, ayudas breves y avisos antes de borrar algo."],
]

const contentDecisions = [
  ["Muchas personas entrarán desde el celular.", "Títulos de 1 a 6 palabras, párrafos de máximo 3 líneas y botones con verbo.", "Toda la tienda"],
  ["Algunas personas no están acostumbradas a comprar en línea.", "Explicar el proceso en pasos y avisar en el carrito cómo se hace el pedido.", "Carrito y «Cómo comprar»"],
  ["El pago no se hace en la página.", "Decirlo con claridad antes de enviar el pedido, en palabras sencillas.", "Resumen del pedido"],
  ["Hay dudas frecuentes sobre tallas, envíos y cambios.", "Texto de ayuda junto a la talla y botón de WhatsApp a la vista.", "Detalle del producto y Contacto"],
  ["Compran hombres y mujeres, con estilos distintos.", "Lenguaje incluyente, sin estereotipos, en línea con «Tu regla, tu estilo».", "Toda la tienda"],
  ["La interfaz usa fondo oscuro con texto claro.", "Textos con contraste AA y sin grises tenues. El ámbar se reserva para destacar.", "Diseño gráfico (2.10)"],
  ["La marca es joven y cercana.", "Voz cercana, con «tú», sin frases rebuscadas ni exceso de formalidad.", "Toda la tienda"],
  ["El administrador no es una persona técnica.", "Etiquetas claras, ayudas breves y confirmación antes de eliminar.", "Panel de productos"],
]

const heuristics = [
  ["1. Visibilidad del estado del sistema", "El carrito muestra cuántos productos tiene. Cada acción responde con un mensaje corto («Producto agregado»). Las listas indican cuántos productos coinciden con los filtros."],
  ["2. Coincidencia entre el sistema y el mundo real", "Usamos las palabras de una tienda de ropa: «talla», «carrito», «pedido». Las categorías son Hombre, Mujer y Accesorios, como en el local."],
  ["3. Control y libertad del usuario", "Se pueden quitar los filtros con un clic, quitar productos del carrito y volver del resumen al carrito. Antes de eliminar un producto, el administrador debe confirmar."],
  ["4. Consistencia y estándares", "La misma acción siempre tiene el mismo nombre. El botón principal es siempre ámbar y el carrito siempre está arriba. El manual de estilo (2.12.6) fija las reglas."],
  ["5. Prevención de errores", "Se pide elegir la talla antes de agregar. El botón de enviar pedido no se activa con el carrito vacío. Se avisa que en la página no se paga."],
  ["6. Reconocer antes que recordar", "Las etiquetas de los formularios están siempre visibles, no solo dentro del campo. Los filtros y las migas de pan están a la vista. El resumen del pedido se muestra antes de enviarlo."],
  ["7. Flexibilidad y eficiencia de uso", "Quien sabe lo que busca usa el buscador y los filtros. Quien quiere explorar usa las categorías. El botón de WhatsApp siempre está a mano."],
  ["8. Diseño estético y minimalista", "Textos cortos, una sola acción principal por pantalla y nada de texto decorativo que no ayude a decidir."],
  ["9. Ayudar a reconocer, diagnosticar y recuperarse de los errores", "Los mensajes de error dicen qué pasó y qué hacer, en lenguaje cotidiano y sin códigos técnicos."],
  ["10. Ayuda y documentación", "Hay una página «Cómo comprar», una ayuda para elegir la talla y un botón de WhatsApp para resolver dudas."],
]

const inclusion = [
  ["Lenguaje incluyente", "No suponemos el género de la persona. Usamos formas neutras y descripciones por prenda, no por estereotipos (RNF03).", "En vez de «Bienvenido a NKL»: «Te damos la bienvenida a NKL»."],
  ["Lenguaje sencillo", "Palabras de uso diario, frases cortas y sin anglicismos innecesarios.", "«Enviar pedido» en vez de «Checkout»."],
  ["Contraste y legibilidad", "Contraste mínimo AA, letra base de al menos 16 px y página que se pueda ampliar hasta el 200 % sin perder contenido (RNF04).", "Blanco sobre negro: 19,8 : 1."],
  ["No depender solo del color", "Todo estado se comunica también con texto o con un ícono.", "Error en un campo: texto «Escribe tu nombre» más un ícono de alerta."],
  ["Textos alternativos", "Cada foto de producto tiene una descripción corta que dice qué se ve. Las imágenes decorativas llevan el texto alternativo vacío.", "«Jean negro de corte recto, visto de frente»."],
  ["Teclado y lectores de pantalla", "Orden lógico de lectura, foco visible, etiquetas asociadas a cada campo e idioma de la página declarado en español.", "El botón del carrito se anuncia como «Carrito, 2 productos»."],
  ["Enlaces y botones descriptivos", "El texto del enlace dice a dónde lleva.", "«Ver detalle del jean negro» en vez de «Clic aquí»."],
  ["Carga cognitiva baja", "Una idea por frase, instrucciones por pasos, sin tiempos límite y mensajes que no culpan a la persona.", "«No encontramos ese producto» en vez de «Escribiste mal»."],
  ["Contexto de las personas usuarias", "Precios en pesos colombianos con punto de miles e imágenes livianas para conexiones móviles limitadas (RNF10).", "$89.900"],
]

function UXTable({ caption, headers, rows, minWidth = "min-w-[700px]" }) {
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

function UXHeading({ number, children }) {
  return (
    <div className="mb-6 border-b border-neutral-800 pb-4">
      <p className="text-xs font-semibold uppercase text-amber-400">{number}</p>
      <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">{children}</h2>
    </div>
  )
}

function ProjectUXPlan() {
  return (
    <>
      <section id="uiux" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <UXHeading number="2.11">Planificación de interfaz de usuario (UI) y experiencia de usuario (UX)</UXHeading>
        <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">Esta sección describe las interfaces que vamos a construir (sin imágenes; los bocetos están en 2.13) y el recorrido que hará el cliente por ellas.</p>
        <h3 className="mb-4 font-display text-2xl uppercase text-white">2.11.1 Interfaces de la tienda</h3>
        <UXTable caption="Interfaces de la tienda, sus usuarios y requisitos" headers={["Interfaz", "Descripción", "Usuario", "Requisitos"]} rows={interfaces} minWidth="min-w-[900px]" />
        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">2.11.2 Recorrido principal del cliente</h3>
        <p className="mb-5 max-w-4xl leading-relaxed text-neutral-300">Este es el recorrido del cliente, desde que entra hasta que habla con NKL. Sirve para saber qué necesita leer en cada momento y escribir cada texto en el lugar correcto.</p>
        <UXTable caption="Recorrido principal del cliente por la tienda" headers={["Etapa", "Qué hace la persona", "Qué necesita leer", "Interfaz"]} rows={journey} minWidth="min-w-[900px]" />
      </section>

      <section id="contenido-ux" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <UXHeading number="2.12">Diseño de contenido de interfaz de usuario</UXHeading>
        <p className="max-w-4xl leading-relaxed text-neutral-300">
          Este apartado define cómo se escribe la tienda: a quién le hablamos, con qué voz, con qué reglas y con qué textos. Es la base para que todos los mensajes sean claros, incluyentes y coherentes con la marca NKL.
        </p>
      </section>

      <section id="investigacion-usuarios" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <UXHeading number="2.12.1">Investigación de usuarios</UXHeading>
        <p className="mb-6 max-w-4xl leading-relaxed text-neutral-300">Para escribir bien necesitamos saber para quién escribimos. Aquí se presentan los métodos de investigación y los perfiles preliminares de las personas que usarán la tienda.</p>
        <h3 className="mb-4 font-display text-2xl uppercase text-white">Métodos de investigación</h3>
        <UXTable caption="Métodos de investigación de usuarios" headers={["Método", "Con quién", "Qué queremos saber", "Cuándo"]} rows={researchMethods} minWidth="min-w-[900px]" />

        <h3 className="mb-4 mt-8 font-display text-2xl uppercase text-white">Preguntas de la encuesta corta</h3>
        <UXTable caption="Preguntas de la encuesta corta y su propósito" headers={["#", "Pregunta", "Para qué sirve"]} rows={surveyQuestions} minWidth="min-w-[760px]" />

        <h3 className="mb-3 mt-8 font-display text-2xl uppercase text-white">Perfiles preliminares</h3>
        <p className="mb-5 max-w-4xl leading-relaxed text-neutral-300">Son personajes de ejemplo, construidos con lo que sabemos de NKL (apartados 1.2, 1.3 y 2.2). No son personas reales y se ajustarán con los resultados de la entrevista, la encuesta y las pruebas de usabilidad.</p>
        <UXTable caption="Perfiles preliminares de las personas usuarias" headers={["Perfil", "Quién es", "Qué necesita de la tienda"]} rows={personas} minWidth="min-w-[820px]" />
      </section>

      <section id="contenido-investigacion" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <UXHeading number="2.12.2">Consideraciones para el diseño de contenido según la investigación de usuarios</UXHeading>
        <p className="mb-5 max-w-4xl leading-relaxed text-neutral-300">Con lo que sabemos hasta ahora tomamos estas decisiones para escribir los textos de la tienda:</p>
        <UXTable caption="Decisiones de contenido basadas en la investigación de usuarios" headers={["Lo que sabemos o suponemos", "Decisión de contenido", "Dónde se aplica"]} rows={contentDecisions} minWidth="min-w-[850px]" />
      </section>

      <section id="usabilidad" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <UXHeading number="2.12.3">Características de usabilidad (principios de Jakob Nielsen)</UXHeading>
        <p className="mb-5 max-w-4xl leading-relaxed text-neutral-300">Aplicamos las diez heurísticas de usabilidad de Jakob Nielsen. La tabla muestra cómo se refleja cada una en los textos y en la interfaz de NKL Store.</p>
        <UXTable caption="Aplicación de los principios de usabilidad de Jakob Nielsen" headers={["Principio", "Cómo lo aplicamos en NKL Store"]} rows={heuristics} minWidth="min-w-[760px]" />
      </section>

      <section id="inclusion" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
        <UXHeading number="2.12.4">Características de inclusión</UXHeading>
        <p className="mb-5 max-w-4xl leading-relaxed text-neutral-300">La tienda debe poder usarla cualquier persona, sin importar su género, su edad, su conexión a internet o si tiene alguna discapacidad. Estas son las características de inclusión que aplicamos (ver también RNF03 y RNF04).</p>
        <UXTable caption="Características de inclusión, aplicación y ejemplo" headers={["Aspecto", "Cómo lo aplicamos", "Ejemplo"]} rows={inclusion} minWidth="min-w-[900px]" />
      </section>
    </>
  )
}

export default ProjectUXPlan
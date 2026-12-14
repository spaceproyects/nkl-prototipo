const contrastRows = [
  ["Blanco (#FFFFFF) sobre negro (#0A0A0A)", "19,8 : 1", "Títulos, textos principales y textos de menú."],
  ["Ámbar (#FFB900) sobre negro (#0A0A0A)", "11,5 : 1", "Precios, enlaces, insignias y detalles destacados."],
  ["Negro (#0A0A0A) sobre ámbar (#FFB900)", "11,5 : 1", "Texto de los botones principales."],
  ["Blanco (#FFFFFF) sobre ámbar (#FFB900)", "1,7 : 1", "No se usa: no cumple el contraste mínimo de 4,5 : 1 de WCAG AA."],
]

const componentRows = [
  ["Botón principal", "Fondo ámbar con texto negro. Se usa para la acción más importante de cada pantalla: «Agregar al carrito» y «Enviar pedido por WhatsApp». Solo hay uno por pantalla."],
  ["Botón secundario", "Borde ámbar y texto blanco sobre fondo negro. Se usa para acciones de apoyo: «Seguir comprando», «Quitar filtros» y «Cancelar»."],
  ["Tarjeta de producto", "Foto, nombre en blanco y precio en ámbar. Si el producto está agotado, muestra la insignia «Agotado»."],
  ["Campos de formulario", "Etiqueta siempre visible encima del campo, borde claro y mensaje de error debajo del campo, con texto e ícono (no solo color)."],
  ["Foco del teclado", "Contorno ámbar visible en todos los elementos interactivos, para poder navegar sin ratón (RNF04)."],
  ["Mensajes del sistema", "Cuadro corto y visible junto a la acción, con texto claro y un ícono. Los tonos de apoyo para éxito y error se elegirán cumpliendo el contraste AA."],
  ["Imágenes", "Fotos optimizadas, con texto alternativo y con espacio reservado para que la página no «salte» al cargar (RNF10)."],
]

function InterfaceTable({ caption, headers, rows }) {
  return (
    <div className="min-w-0 overflow-x-auto border border-neutral-800">
      <table className="w-full min-w-[680px] text-left text-sm">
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

function ProjectInterface() {
  return (
    <section id="interfaz" className="scroll-mt-24 min-w-0 py-10 sm:py-14">
      <div className="mb-6 border-b border-neutral-800 pb-4">
        <p className="text-xs font-semibold uppercase text-amber-400">2.10</p>
        <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-4xl">Diseño de Interfaz gráfica de usuario (IGU)</h2>
      </div>
      <p className="max-w-4xl leading-relaxed text-neutral-300">
        Este apartado define cómo se ve la tienda. Parte de los elementos de marca de NKL (apartado 1.2.2): negro, ámbar y blanco, con las tipografías Anton y Poppins. Estas decisiones se aplican después en los bocetos, wireframes y mockups (2.13).
      </p>

      <div className="mt-8">
        <h3 className="font-display text-2xl uppercase text-white">2.10.1 Colores y contraste</h3>
        <p className="mb-5 mt-2 max-w-4xl leading-relaxed text-neutral-300">
          Con fondo oscuro, el contraste entre el texto y el fondo es lo más importante para que todo se lea bien. Esta tabla muestra las combinaciones de la paleta y su relación de contraste; el mínimo de WCAG AA para texto normal es 4,5 : 1.
        </p>
        <InterfaceTable caption="Combinaciones de colores, contraste y uso" headers={["Combinación", "Contraste", "Uso"]} rows={contrastRows} />
        <p className="mt-4 border-l-2 border-amber-400 pl-4 text-sm font-semibold text-white">Regla: sobre los botones ámbar, el texto siempre es negro.</p>
      </div>

      <div className="mt-10">
        <h3 className="font-display text-2xl uppercase text-white">2.10.2 Tipografía</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="border border-neutral-800 bg-neutral-900/40 p-4">
            <h4 className="font-display text-2xl uppercase text-white">Anton</h4>
            <p className="mt-2 leading-relaxed text-neutral-300">Títulos y menú. Se usa en textos cortos, no en párrafos.</p>
          </div>
          <div className="border border-neutral-800 bg-neutral-900/40 p-4">
            <h4 className="text-xl font-semibold text-white">Poppins</h4>
            <p className="mt-2 leading-relaxed text-neutral-300">Textos, descripciones y precios.</p>
          </div>
        </div>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="border-l-2 border-neutral-700 pl-4"><dt className="text-xs font-semibold uppercase text-amber-400">Tamaños (propuesta)</dt><dd className="mt-1 leading-relaxed text-neutral-300">Texto base de 16 px o más, títulos de 24 a 40 px según el nivel y botones de 16 px.</dd></div>
          <div className="border-l-2 border-neutral-700 pl-4"><dt className="text-xs font-semibold uppercase text-amber-400">Respaldo</dt><dd className="mt-1 leading-relaxed text-neutral-300">Si las fuentes no cargan, se usa una fuente sin serifa del sistema para que el texto siga siendo legible.</dd></div>
        </dl>
      </div>

      <div className="mt-10">
        <h3 className="font-display text-2xl uppercase text-white">2.10.3 Componentes</h3>
        <p className="mb-5 mt-2 max-w-4xl leading-relaxed text-neutral-300">Los componentes se repiten en toda la tienda, para que la interfaz sea coherente y cada texto se escriba una sola vez.</p>
        <InterfaceTable caption="Componentes de interfaz y sus características" headers={["Componente", "Descripción"]} rows={componentRows} />
      </div>

      <div className="mt-10">
        <h3 className="font-display text-2xl uppercase text-white">2.10.4 Adaptación a celular, tableta y computador</h3>
        <p className="mt-3 max-w-4xl leading-relaxed text-neutral-300">
          La tienda se diseña primero para celular, porque probablemente la mayoría de los clientes entrará desde ahí. En celular los productos se muestran en dos columnas y el menú se agrupa en un botón; en tableta y computador se muestran más columnas y el menú queda a la vista. Los botones y los enlaces son lo bastante grandes para tocarlos con el dedo (RNF13).
        </p>
      </div>
    </section>
  )
}

export default ProjectInterface
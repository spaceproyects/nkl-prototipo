# NKL Store — Test de usabilidad simulado (recorrido guiado)

**Qué es:** una evaluación del equipo que simula a un cliente nuevo usando la tienda desde el celular. Se hicieron las 6 tareas del plan de 4.6 en la tienda real (entorno local, catálogo real de Google Sheets), con pantalla de celular de 375 × 812 px, carrito vacío y sin preferencias guardadas.
**Fecha:** 10 de diciembre de 2026.
**Evaluador:** recorrido experto (simulación). **No reemplaza** el test con 5 personas reales de 4.6: sirve para corregir los problemas antes de aplicarlo.

> En Notion, pegar esto en **4.6**, debajo del plan, con el título «Resultados del recorrido simulado».

---

## Resultados por tarea

| Tarea | Resultado | Toques | Qué pasó |
|---|---|---|---|
| T1. Encuentra una gorra plana y dime su precio. | ✅ Lo logra | 3 (Menú → Accesorios → Gorras planas) | El precio ($ 60.000) se ve de inmediato. Todas las gorras salen «Agotado» porque en la hoja no tienen stock. Las 7 gorras se llaman igual («Gorra Plana») y solo se distinguen por la foto. |
| T2. Busca un jean de tu talla. | ⚠️ Con dificultad | 8 o más | Desde el inicio, buscar «jean» funciona (26 productos). Pero desde la sección de gorras, la búsqueda conserva los filtros de Accesorios sin mostrarlos y dice «No hay productos con esos filtros.». Para filtrar por talla hay que bajar entre 35 tallas repetidas (S y Talla S, L y Talla L, Única, Talla única, Talla unica, Talla unidad…) y más de 100 colores; el botón «Ver resultados» queda al final de todo. |
| T3. Agrega una pantaloneta talla L al carrito. | ✅ Lo logra | 3 | Aparece «Producto agregado al carrito» y el contador sube a 1. Justo después, el botón cambia a «AGOTADO» y dice «0 unidades en total para este producto», aunque el mismo producto en otro color sí tiene talla L: parece que algo salió mal. |
| T4. Cambia la cantidad a 2 y luego quítala. | ⚠️ A medias | 2 | El botón «+» está apagado porque solo hay 1 unidad, pero no dice por qué. «Quitar» funciona y muestra «Tu carrito está vacío» con «Ver catálogo». |
| T5. Haz el pedido hasta antes de enviarlo por WhatsApp. | ⚠️ Con dificultad | 9 | El formulario es claro: acepta el celular con espacios, Nequi viene elegido y explica que el pago se acuerda por WhatsApp. **Problema serio:** con un correo mal escrito, al presionar «Enviar pedido por WhatsApp» el error aparece arriba, fuera de la pantalla. La persona solo ve que el botón «no hace nada». |
| T6. ¿Dónde preguntarías por tu talla? | ✅ Lo logra | 1 | Hay varias salidas: barra superior «¿Dudas con tu talla? Escríbenos por WhatsApp», «Te ayudamos con tu talla», botón flotante de WhatsApp y «Guía de tallas». La guía del Jean Wide Leg dice «No disponible» en la medida y no ofrece escribir por WhatsApp. |

**Resumen:** 3 de 6 tareas sin problemas, 3 con dificultad. Ninguna quedó imposible, pero T2 y T5 pueden hacer que un cliente abandone la compra.

---

## Hallazgos, de más grave a menos grave

| # | Hallazgo | Dónde | Gravedad | Cómo corregirlo |
|---|---|---|---|---|
| 1 | El error del formulario queda fuera de la pantalla; el botón parece no funcionar. | Finalizar pedido | Alta | Al enviar con errores, llevar la pantalla y el foco al primer campo con error. |
| 2 | La búsqueda arrastra filtros ocultos de la sección anterior y no encuentra nada. | Buscador | Alta | Al abrir el buscador desde una sección, empezar sin categoría ni subcategoría, o mostrar los filtros activos con un botón para quitarlos. |
| 3 | Tallas y colores repetidos o escritos distinto en la hoja (35 tallas y más de 100 colores en el buscador). | Hoja de Google Sheets y buscador | Alta | Unificar en la hoja: «S, M, L, XL», «Única» y tallas numéricas sin la palabra «Talla». En el buscador, mostrar solo las tallas de la categoría elegida. |
| 4 | Todas las gorras y perfumes salen agotados. | Hoja de Google Sheets | Alta (para el negocio) | Poner el stock real en la hoja. |
| 5 | El botón de accesibilidad tapa contenido en el celular: nombres de productos, el color «Blanco», el aviso de producto agregado y el aviso de cookies. | Todas las páginas | Media | Subirlo un poco o hacerlo más pequeño en celular, y dejar espacio abajo del contenido. |
| 6 | Después de agregar la última unidad, la ficha dice «AGOTADO» y «0 unidades en total», aunque hay otros colores. | Ficha de producto | Media | Decir «Ya tienes la última unidad en tu carrito» y mostrar «Ver carrito». Cambiar «en total para este producto» por «en esta talla y color». |
| 7 | El «+» del carrito está apagado sin explicación. | Carrito | Media | Mostrar «Solo queda 1 unidad» debajo de la cantidad. |
| 8 | El botón «Ver resultados» del buscador queda al final de una lista muy larga, y al tocar una talla la lista se mueve (se eligió Talla 4XL en vez de Talla 9). | Buscador | Media | Dejar «Ver resultados» fijo abajo del panel y marcar la talla elegida de forma clara (también para lectores de pantalla). |
| 9 | Al aplicar filtros con pocos resultados, la página se abre en el pie de página. | Lista de productos | Baja | Llevar la pantalla al título de resultados. |
| 10 | Las 7 gorras planas se llaman igual. | Hoja de Google Sheets | Baja | Agregar el diseño o color al nombre, por ejemplo «Gorra Plana Los Angeles Beige». |
| 11 | No se muestra cuántos resultados hay («26 productos»). | Resultados de búsqueda | Baja | Ya está pendiente en 2.12.8 y HU 2. |
| 12 | La guía de tallas dice «No disponible» y no ofrece ayuda. | Guía de tallas | Baja | Agregar «¿Dudas? Escríbenos por WhatsApp» dentro de la guía. |
| 13 | El ícono del carrito no dice cuántos productos tiene para lectores de pantalla. | Encabezado | Baja | Etiqueta «Carrito, 1 producto» (como dice 2.12.7). |
| 14 | El título de la pestaña tiene espacios de más: «Resultados para  jean  · NKL». | Resultados de búsqueda | Baja | Quitar los espacios. |

## Correcciones aplicadas (10 de diciembre de 2026)

Se corrigieron en la tienda los hallazgos 1, 2, 5, 6, 7 y 8, y se volvieron a probar en celular (375 px):

| # | Qué se cambió | Comprobado |
|---|---|---|
| 1 | Al enviar el pedido con errores, la pantalla baja o sube hasta el primer campo con error y lo deja seleccionado. Encima del botón aparece «Revisa el campo marcado en rojo para poder enviar tu pedido.». | Con el correo «laura@correo», la pantalla va directo al campo de correo. |
| 2 | Si la persona estaba navegando una sección, el buscador se abre limpio, sin filtros escondidos. Si ya estaba en unos resultados, se conservan los filtros para afinarlos. | Desde Gorras planas, «jean» ahora muestra los jeans. |
| 5 | El botón de accesibilidad y el de WhatsApp quedan más pequeños y pegados a las esquinas de abajo en el celular. El aviso de cookies y el mensaje «Producto agregado» quedan por encima de ellos. | El aviso de cookies ya no queda tapado. |
| 6 | Si la persona ya tiene la última unidad en el carrito, la ficha dice «Ya está en tu carrito» y «Ya tienes la última unidad de esta talla en tu carrito. Ver carrito», en vez de «Agotado». | Probado con el Jean Barrel. |
| 7 | En el carrito, cuando el «+» está apagado, aparece «Solo queda 1 unidad en esta talla.». | Probado con el Jean Barrel. |
| 8 | Los botones «Limpiar todo» y «Ver resultados» quedan fijos abajo del buscador. Tallas y colores muestran solo las opciones de la categoría elegida, las primeras 12 con «Ver todas (n)», y la opción elegida se marca con ✓ (también para lectores de pantalla). | Con «Mujer», las tallas bajan de 35 a 17; «Mujer + Talla 9» muestra 4 jeans. |

Quedan pendientes: 3, 4 y 10 (se corrigen en la hoja de Google Sheets: por ejemplo, la hoja tiene «Talla  S» con doble espacio), y 9, 11, 12, 13 y 14 (menores).

## Lo que funcionó bien
- Llegar a una categoría desde el menú del celular (3 toques).
- Mensajes claros: «Producto agregado al carrito», «Tu carrito está vacío», errores en lenguaje sencillo y sin culpar.
- El formulario acepta el celular con espacios y explica que no se paga en la página.
- Siempre hay una forma de pedir ayuda por WhatsApp.
- Cuando no se pudo leer la hoja de Google Sheets (un corte de conexión durante la prueba), la tienda siguió funcionando con la última copia guardada.

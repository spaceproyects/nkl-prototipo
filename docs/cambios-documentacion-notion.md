# Cambios para la página de Notion «Proyecto NKL Store – Fase 1: Planificación»

Objetivo: que el documento describa la tienda tal como está construida hoy.
Cada punto dice **dónde**, **qué texto hay ahora** y **qué texto poner**.

> Los puntos pendientes que se dejaron aparte (cuenta de Davivienda, número de
> WhatsApp y errores de la hoja de Google Sheets) no se tocan aquí.

---

## A. Errores del propio documento

### A1. Numeración repetida y saltos
Hay dos apartados **2.2** y falta el **2.5**. Renombrar estos títulos (de abajo hacia arriba, para no confundirse):

| Ahora | Cambiar a |
|---|---|
| 2.4 Diagrama de Casos de Uso | 2.5 Diagrama de Casos de Uso |
| 2.4.1 Diagrama general | 2.5.1 Diagrama general |
| 2.4.2 Diagramas específicos | 2.5.2 Diagramas específicos |
| 2.4.2.1 / 2.4.2.2 / 2.4.2.3 | 2.5.2.1 / 2.5.2.2 / 2.5.2.3 |
| 2.3 Usuarios – Roles | 2.4 Usuarios – Roles |
| 2.3.1 / 2.3.2 / 2.3.3 | 2.4.1 / 2.4.2 / 2.4.3 |
| 2.2 Especificación de requisitos de software (ERS) | 2.3 Especificación de requisitos de software (ERS) |
| 2.2.1 / 2.2.1.1 / 2.2.2 | 2.3.1 / 2.3.1.1 / 2.3.2 |

«2.2 Entrevistas, revisión de documentos, etc.» se queda como **2.2**. Así 2.6 en adelante no cambia.

Falta el **1.3.2**. Renombrar (de arriba hacia abajo): 1.3.3 → 1.3.2, 1.3.4 → 1.3.3, 1.3.5 → 1.3.4, 1.3.6 → 1.3.5, 1.3.7 → 1.3.6, 1.3.8 → 1.3.7, 1.3.9 → 1.3.8.
Y actualizar las referencias que los citan:
- 1.5 Cronograma: «(ver 1.3.8)» → «(ver 1.3.7)».
- 2.2 Guion de preguntas, pregunta 1: «(1.3.3)» → «(1.3.2)».
- ERS, párrafo inicial: «alcance definido en 1.3.6» → «alcance definido en 1.3.5».
- 2.8 Herramientas, fila Hosting: «(1.3.8)» → «(1.3.7)».

Referencias a apartados que no existen en este documento: «2.13» (bocetos) y «4.6» (pruebas de usabilidad). Si esas secciones van en otra entrega, dejar como está; si no, quitar la referencia.

### A2. Tabla de requisitos funcionales (2.2.1 → 2.3.1)
- Fila RF09, descripción: «crea, edita, marca como agotados y **eliminar** productos» → «crea, edita, marca como agotados y **elimina** productos».
- La última fila está vacía. Llenarla con:
  - Funcionalidad: **RF10 – Iniciar sesión como administrador**
  - Descripción: El sistema deberá pedir usuario y contraseña antes de dar acceso a la gestión del catálogo.
  - Usuario: Administrador
  - Tipo: Ideal

### A3. Cuadro de RF10 (falta en 2.2.1.1 → 2.3.1.1)
Agregar después del cuadro de RF09:

| | |
|---|---|
| ID del requerimiento | RF10 |
| Nombre del requerimiento | Iniciar sesión como administrador |
| Descripción | Requisito principal, para el administrador. Incluye los requisitos implícitos RF10.1 – Validar usuario y contraseña, RF10.2 – Cerrar sesión y RF10.3 – Impedir el acceso a la gestión del catálogo sin sesión iniciada (RNF07). |
| Prioridad | Media |

### A4. Tabla de herramientas (2.8)
Tiene dos filas vacías. Ver B3.

---

## B. Ajustar el documento a lo que tiene la tienda

### B1. 1.1.8 Infraestructura tecnológica
Cambiar «**Tecnología:** React y Vite» por:
- **Tecnología:** React y Vite, con Tailwind CSS para los estilos y React Router para la navegación entre páginas
- **Catálogo:** hoja de Google Sheets publicada como CSV, que la tienda lee y actualiza sola cada 2 minutos
- **Fotos:** carpeta de imágenes del proyecto y, como respaldo, Cloudinary

### B2. 1.1.9 Desarrollos y logros
Reemplazar el párrafo por:
> Tienda web de NKL con catálogo por categorías y subcategorías, búsqueda y filtros, ficha de producto con guía de tallas, favoritos, productos vistos recientemente, carrito de compras que se conserva al recargar, formulario de pedido con envío por WhatsApp, preguntas frecuentes, políticas legales (privacidad, términos, cookies y reembolso) y opciones de accesibilidad.

### B3. 2.8 Selección de herramientas
Llenar las dos filas vacías y agregar una tercera:

| Herramienta | Para qué se usa | Por qué la elegimos | Estado |
|---|---|---|---|
| Tailwind CSS | Dar estilo a la interfaz (colores, tamaños, espacios y adaptación a celular). | Permite aplicar la paleta y los tamaños de la marca de forma consistente en todos los componentes. | Definida |
| React Router | Navegar entre las páginas de la tienda (inicio, producto, carrito, pedido, favoritos y políticas). | Cada página tiene su propia dirección, que se puede compartir y abrir directamente. | Definida |
| Cloudinary | Guardar y entregar las fotos de los productos en un tamaño optimizado. | Reduce el peso de las imágenes y ayuda a cumplir el tiempo de carga (RNF10). Tiene un plan gratuito. | Definida |

Cambiar la fila «Backend y base de datos» por:

| Google Sheets (catálogo) | Guardar el catálogo: nombre, categoría, precio, tallas, colores, stock y fotos de cada producto. | El propietario ya sabe usar una hoja de cálculo, no tiene costo y no exige montar un servidor. Un backend con base de datos propio queda para una fase posterior si el catálogo crece. | Definida |
|---|---|---|---|

Párrafo debajo de la tabla: «Las decisiones sobre el hosting, el dominio y el backend dependen…» → «Las decisiones sobre el hosting y el dominio dependen…».

### B4. Administrador (RF09, RF10, HU 9, HU 10)
No hay que borrar los requisitos ni los diagramas: siguen siendo el objetivo. Solo aclarar cómo se cumple hoy.

Agregar después del cuadro de RF10:
> **Estado actual de RF09 y RF10:** en la versión actual de la tienda el catálogo se administra desde una hoja de Google Sheets. Allí el propietario de NKL crea y edita productos, cambia precios y fotos, y marca los agotados poniendo el stock en 0; la tienda lee la hoja y se actualiza sola cada 2 minutos. El acceso queda protegido por la cuenta de Google del propietario, así que la tienda todavía no tiene inicio de sesión ni panel propios. Estos quedan como mejora para una fase posterior.

En 2.3.2 Administrador (→ 2.4.2), agregar al final:
> En la versión actual cumple este rol editando la hoja de Google Sheets del catálogo con su propia cuenta de Google.

### B5. Formulario del pedido (HU 6 y 2.12.8)
La tienda pide más datos que «Tu nombre» y «Comentarios», porque NKL necesita saber a dónde enviar.

HU 6, flujo normal, paso 3: «El cliente escribe su nombre y confirma.» → «El cliente escribe sus datos de envío, elige el método de pago, acepta los términos y la política de privacidad, y confirma.»

HU 6, criterio 3 «Nombre sin escribir» → **«Datos incompletos»**: Si falta algún dato obligatorio o no es válido / Cuando el cliente presiona el botón de confirmar / Se muestra debajo de cada campo qué falta corregir y no se abre WhatsApp.

2.12.8, tabla «Campos de los formularios», reemplazar las filas de «Datos del pedido» por:

| Formulario | Etiqueta | Texto de ayuda o validación | Obligatorio |
|---|---|---|---|
| Datos del pedido | Nombre y apellido | Escribe tu nombre y apellido. | Sí |
| Datos del pedido | Teléfono / WhatsApp | Celular colombiano de 10 dígitos que empiece por 3. | Sí |
| Datos del pedido | Correo electrónico | Escribe un correo electrónico válido. | Sí |
| Datos del pedido | Ciudad | Escribe tu ciudad. | Sí |
| Datos del pedido | Dirección | Escribe tu dirección completa. | Sí |
| Datos del pedido | Observaciones (opcional) | Por ejemplo, si tienes dudas con la talla. | No |
| Datos del pedido | Método de pago | Nequi, Bre-B o Davivienda. | Sí |
| Datos del pedido | Acepto los términos y la política de privacidad | Casilla de aceptación. | Sí |

2.12.8, «Mensajes de error», fila «Nombre sin escribir al enviar el pedido» → **«Datos del pedido incompletos»**: «Escribe tu nombre y apellido» / «Ingresa un celular colombiano válido de 10 dígitos que empiece por 3» / «Escribe un correo electrónico válido» / «Escribe tu ciudad» / «Escribe tu dirección completa» / «Debes aceptar los términos y la política de privacidad para continuar». Dónde: debajo de cada campo.

2.7 Diagrama de clases, fila «Pedido»: «nombre del cliente, comentarios, productos y total» → «nombre, teléfono, correo, ciudad, dirección, observaciones, método de pago, productos y total».

### B6. Métodos de pago y tratamiento de datos (2.12.9)
«Pago, entrega y cambios» → agregar: «Recibimos pagos por Nequi, Bre-B y transferencia a Davivienda. Antes de que pagues te confirmamos por WhatsApp el valor del envío y los datos de pago.»

«Tratamiento de datos»: reemplazar «Solo usamos tu nombre y los datos de tu pedido…» por:
> Usamos tu nombre, teléfono, correo, ciudad y dirección solo para atender y enviar tu pedido por WhatsApp. No pedimos ni guardamos datos de pago en la página. Tratamos tu información según la Ley 1581 de 2012 de protección de datos personales. Consulta la Política de privacidad para más detalles.

### B7. Navegación y páginas (2.9.2 y 2.12.7)
| Elemento | Ahora en el documento | Cambiar a (como está en la tienda) |
|---|---|---|
| Menú principal | Hombre \| Mujer \| Accesorios \| Contacto | Hombre \| Mujer \| Accesorios \| Nosotros. Los datos de contacto y la ubicación van en el pie de página y en el botón flotante de WhatsApp. |
| Buscador | Campo visible en el encabezado | Ícono de lupa en el encabezado que abre un panel con el campo «Buscar por nombre» y los filtros. Así ocupa poco espacio en celular. |
| Migas de pan | Inicio > Hombre > Jean negro | Botón «Volver» que regresa a la lista o subcategoría anterior y conserva la posición donde estaba la persona. |
| Encabezado | Logo, categorías, Contacto, buscador, carrito | Logo, categorías, Nosotros, buscador, favoritos y carrito con el número de productos. |
| Pie de página | Cómo comprar \| Contacto \| Tratamiento de datos | Categorías, contacto (WhatsApp y dirección), métodos de pago, redes sociales, Política de privacidad, Términos y condiciones, Política de cookies, Política de reembolso y Preguntas frecuentes. |
| Página «Cómo comprar» | Página propia | Se responde en **Preguntas frecuentes**. |
| Título de cada página | «Hombre \| NKL Store»; inicio: «NKL Store: ropa, calzado y accesorios» | «Hombre · NKL»; inicio: «NKL — Tu regla, tu estilo». |
| Botón de la tarjeta de producto | Ver detalle | Toda la tarjeta lleva al producto; al pasar el cursor aparece «Ver producto →». |

En 2.11.1, fila «Contacto y ubicación»: cambiar la descripción a «Datos de contacto y ubicación en el pie de página de todas las páginas, más el botón flotante de WhatsApp.» y agregar filas:
- **Favoritos** – Lista de productos guardados con el corazón. – Cliente
- **Preguntas frecuentes** – Cómo comprar, pagos, envíos, tallas y cambios. – Cliente
- **Políticas legales** – Privacidad, términos, cookies y reembolso. – Cliente

### B8. Color ámbar (1.2.2 y 2.10.1)
La tienda usa **#FBBF24**, no #FFB900.
- Paleta: «Amarillo ámbar #FFB900» → «Amarillo ámbar #FBBF24».
- Tabla de contraste:
  - «Ámbar (#FFB900) sobre negro (#0A0A0A) – 11,5 : 1» → «Ámbar (#FBBF24) sobre negro (#0A0A0A) – 11,9 : 1».
  - «Negro (#0A0A0A) sobre ámbar (#FFB900) – 11,5 : 1» → «Negro (#0A0A0A) sobre ámbar (#FBBF24) – 11,9 : 1».
  - «Blanco (#FFFFFF) sobre ámbar (#FFB900) – 1,7 : 1» → «Blanco (#FFFFFF) sobre ámbar (#FBBF24) – 1,7 : 1» (sigue sin cumplir, no se usa).

### B9. Tipografía (2.10.2)
«Tamaños (propuesta): texto base de 16 px o más…» → «Tamaños: texto base de 16 px en celular y 17 px en computador; ningún texto de la interfaz baja de 12 px; títulos de 24 a 40 px según el nivel y botones de 16 px.»

---

## C. Lo que el documento pide y la tienda todavía no tiene
Estos se dejaron igual en el documento, porque son requisitos válidos. Quedan como pendientes en el código:
- Mostrar la cantidad de resultados («12 productos») en búsquedas y filtros (HU 2 y HU 3).
- Filtro por rango de precio (RF03, HU 3); hoy solo se puede ordenar por precio.
- Textos centralizados en un solo archivo (RNF15).
- Mensaje de error de carga del catálogo con la opción de escribir por WhatsApp (2.12.8).
- Mensaje de filtros sin resultados con el texto del manual: «Ningún producto cumple con estos filtros. Prueba con menos filtros o quítalos para ver todo.»

# NKL Store — Textos faltantes para la documentación en Notion

Este archivo completa lo que la página **Proyecto_NKL_Store__Documentacion** no tiene según la guía del curso.
Está escrito a partir de la tienda real (código de `nkl-prototipo`, revisado el 3 de diciembre de 2026).
Cópialo en Notion sección por sección.

> Antes de pegar: decidan cuál de las tres páginas de Notion es la oficial y borren o archiven las otras dos
> («Proyecto del curso» y «Proyecto NKL Store – Fase 1: Planificación»). Así liberan bloques, y el plan gratuito
> de Notion vuelve a permitir cambios.

Las imágenes de 2.13 están en `docs/mockups/`.

---

## 0. Portada (va al inicio de la página)

**UNIVERSIDAD DEL VALLE** — Sede Norte del Cauca
Tecnología en Desarrollo de Software
Diseño de Contenido para Interfaces de Usuario

**PROYECTO DEL CURSO**
NKL Store: tienda en línea de ropa y accesorios

| | |
|---|---|
| Integrante 1 | Juan Manuel Sánchez |
| Integrante 2 | Emmanuel Muñoz Dorado |
| Integrante 3 | Juan José Cifuentes Peña |
| Docente | Julián A. Balanta S., M.Sc. |
| Fecha de entrega | (escribir la fecha de esta entrega) |

Santander de Quilichao, Cauca – 2026

---

## 1. Correcciones en Planificación

### 1.1.2 Elementos de marca: logo y eslogan
Agregar la imagen del logo del equipo encima del eslogan. La imagen ya está en la página «Proyecto del curso» (sección 1.1.2): se puede copiar desde allí.

### 1.1.8 Infraestructura física y tecnológica
- **Física:** tres computadoras portátiles del equipo y conexión a internet de cada integrante.
- **Tecnológica:** React 19 y Vite 8 para construir la tienda; Tailwind CSS 4 para los estilos; React Router 7 para la navegación entre páginas.
- **Catálogo:** hoja de Google Sheets publicada como CSV. La tienda la lee al abrir y la vuelve a leer cada 2 minutos.
- **Fotos:** carpeta de imágenes optimizadas del proyecto y, como respaldo, Cloudinary.
- **Hosting:** por definir.

### 1.1.9 Desarrollos y logros
Tienda web de NKL con catálogo por categorías y subcategorías, sección de ofertas, búsqueda y filtros por talla y color, ficha de producto con galería, guía de tallas y migas de pan, favoritos, productos vistos recientemente, carrito que se conserva al recargar, formulario de pedido con envío por WhatsApp, preguntas frecuentes, políticas legales (privacidad, términos, cookies y reembolso), página de error 404 y un panel de accesibilidad (texto más grande, alto contraste, letra fácil de leer, resaltar enlaces, cursor grande, lectura en voz alta y detener animaciones).

### 1.3.2 Descripción general del problema (falta; va entre 1.3.1 y 1.3.3)
NKL vende ropa, calzado y accesorios desde su local en Santander de Quilichao y atiende pedidos por WhatsApp, pero no tiene un lugar donde los clientes vean todo el catálogo. Hoy, para saber si hay un producto, qué tallas quedan o cuánto cuesta, la persona debe escribir y esperar respuesta, y el dueño debe enviar fotos y precios uno por uno. Esto hace lenta la venta, genera pedidos incompletos (sin talla, color o dirección) y limita las ventas a quienes ya conocen la tienda. Además, los clientes que entran desde el celular necesitan textos claros que les expliquen cómo pedir y pagar, porque no todos están acostumbrados a comprar en línea.

### 1.4 Mecanismos de comunicación
Unificar la herramienta del tablero de tareas: en una versión dice **Notion** y en otra **Trello**. Dejar solo la que de verdad usan.

---

## 2. Correcciones en Diseño

### Numeración
| Ahora | Cambiar a |
|---|---|
| 2.2 Especificación de requisitos de software (ERS) | **2.3** Especificación de requisitos de software (ERS) |
| (sin título) tabla de requisitos funcionales | **2.3.1 Requisitos funcionales** (agregar el título encima de la tabla) |
| 2.2.1.1 Clasificación de los requisitos funcionales | **2.3.1.1** |
| 2.2.2 Requisitos no funcionales | **2.3.2** |
| 2.3 Usuarios – Roles / 2.3.1 / 2.3.2 / 2.3.3 | **2.4** / 2.4.1 / 2.4.2 / 2.4.3 |
| 2.4 Diagrama de Casos de Uso / 2.4.1 / 2.4.2 / 2.4.2.1–2.4.2.3 | **2.5** / 2.5.1 / 2.5.2 / 2.5.2.1–2.5.2.3 |

En el texto del ERS: «alcance definido en 1.3.6» sigue correcto.

### 2.3.1 Requisitos funcionales
- RF03, descripción: «categoría, talla, y color» → «categoría, talla y color». (El cuadro de RF03 menciona «rango de precio»: quitar esa parte, porque la tienda ordena por precio pero no filtra por rango.)
- RF09, descripción: «crea, edita, marca como agotados y **eliminar** productos» → «El sistema deberá permitir al administrador crear, editar, marcar como agotados y eliminar productos.»
- Agregar la fila que falta:

| FUNCIONALIDAD | DESCRIPCIÓN | USUARIO | TIPO |
|---|---|---|---|
| RF10 – Iniciar sesión como administrador | El sistema deberá pedir usuario y contraseña para acceder a las funciones de administración. | Administrador | Ideal |

### 2.3.1.1 Cuadro de RF10 (falta; va después del cuadro de RF09)
| | |
|---|---|
| **ID del requerimiento** | RF10 |
| **Nombre del requerimiento** | Iniciar sesión como administrador |
| **Descripción** | Requisito principal, para el administrador. Incluye los requisitos implícitos RF10.1 – Validar usuario y contraseña, RF10.2 – Cerrar sesión y RF10.3 – Impedir el acceso a la gestión del catálogo sin sesión iniciada (RNF07). Si los datos no son correctos, el sistema muestra un mensaje claro sin revelar cuál de los dos falló. |
| **Prioridad** | Media |

Debajo del cuadro, agregar esta nota:
> **Estado actual de RF09 y RF10:** en la versión actual el catálogo se administra desde una hoja de Google Sheets. Allí el propietario crea y edita productos, cambia precios, fotos y descuentos, y marca los agotados poniendo el stock en 0. La tienda lee la hoja y se actualiza sola cada 2 minutos. El acceso queda protegido por la cuenta de Google del propietario, por eso la tienda todavía no tiene inicio de sesión ni panel propios; quedan como mejora para una fase posterior.

### 2.6 Historias de usuario
- HU 10: el nombre está cortado. Debe decir **«Iniciar sesión como administrador»**.
- En varias historias las celdas quedaron corridas una columna (por ejemplo «ID Historia | | HU 2»). Revisar que todas sigan el mismo orden: ID Historia | HU n | Nombre | … | Peso | n.

### 2.7 Diagrama de clases — tabla
Fila «Pedido»: «nombre del cliente, comentarios, productos y total» → «nombre y apellido, teléfono, correo, ciudad, dirección, observaciones, método de pago, productos y total».

### 2.8 Selección de herramientas (tabla completa, para reemplazar la que está partida)
| Herramienta | Para qué se usa | Por qué la elegimos | Estado |
|---|---|---|---|
| React | Construir la interfaz con componentes reutilizables (tarjeta de producto, carrito, formularios). | Permite reutilizar piezas y cambiar los textos sin tocar la lógica (RNF14 y RNF15). | Definida |
| Vite | Crear y ejecutar el proyecto y generar la versión para publicar. | Arranca rápido y genera archivos livianos (RNF10). | Definida |
| Tailwind CSS | Dar estilo a la interfaz: colores, tamaños, espacios y adaptación a celular. | Aplica la paleta y los tamaños de la marca de forma consistente. | Definida |
| React Router | Navegar entre las páginas (inicio, producto, carrito, pedido, favoritos, políticas). | Cada página tiene su propia dirección, que se puede compartir. | Definida |
| HTML, CSS y JavaScript | Estructura, estilos y funcionamiento del sitio. | Son estándares del navegador (RNF13). | Definida |
| WhatsApp (enlace de chat) | Abrir una conversación con NKL con el pedido ya escrito. | Es el canal que NKL ya usa y evita una pasarela de pagos. | Definida |
| Google Sheets | Guardar el catálogo: nombre, categoría, precio, tallas, colores, stock, descuento y fotos. | El dueño ya sabe usar una hoja de cálculo, no tiene costo y no exige un servidor. | Definida |
| Cloudinary | Guardar y entregar fotos de productos en tamaño optimizado. | Reduce el peso de las imágenes (RNF10). Tiene plan gratuito. | Definida |
| ESLint | Revisar el código en busca de errores comunes. | Mantiene el código ordenado (RNF14). | Definida |
| Visual Studio Code | Editor de código. | Es gratuito y tiene extensiones para React. | Definida |
| Git y GitHub | Control de versiones y trabajo en equipo. | Deja historial de cambios y evita que se pisen los cambios. | Propuesta |
| W3C Validator, TAW y Lighthouse | Evaluación automática de accesibilidad y rendimiento. | Comprueban el nivel AA de WCAG 2.1 (RNF04) y el tiempo de carga (RNF10). | Propuesta |
| Hosting y dominio | Publicar la tienda con HTTPS (RNF09). | Depende del presupuesto, por ahora $0. | Por definir |

### 2.9.2 Navegación y etiquetado (tabla completa, para reemplazar el texto con símbolos)
Borrar la segunda «Figura 7. Mapa del sitio de NKL Store.» que quedó repetida y pegar:

| Zona | Elementos y etiquetas | Para qué sirve |
|---|---|---|
| Barra de avisos (arriba de todo) | Mensajes que rotan: ofertas, envíos a toda Colombia y métodos de pago. | Dar información de confianza sin ocupar espacio del contenido. |
| Encabezado (siempre visible) | Logo NKL (lleva a Inicio), «Hombre», «Mujer», «Accesorios», «Ofertas», «Nosotros», lupa de búsqueda, favoritos y carrito con el número de productos. En celular, las categorías se agrupan en un botón de menú. | Llegar a cualquier categoría, buscar y ver el carrito desde cualquier página. |
| Buscador | Panel que se abre con la lupa: campo «Buscar por nombre» y filtros de categoría, talla y color. | Buscar sin salir de la página (RF02 y RF03). |
| Botón de WhatsApp | «Escríbenos por WhatsApp», flotante en todas las páginas. | Resolver dudas al instante (RF07). |
| Botón de accesibilidad | Ícono flotante (atajo Alt + A) con opciones de lectura y contraste. | Adaptar la tienda a cada persona (RNF04). |
| Migas de pan | Inicio › Hombre › Deportivo › Pantaloneta Track (en la ficha de producto). | Saber dónde está la persona y volver a un paso anterior. |
| Botón «Volver» | «Volver a Deportivo», «Volver a subcategorías», «Volver al carrito». | Regresar al punto exacto donde estaba la persona. |
| Lista de productos | «Ordenar por»: «Orden recomendado», «Menor a mayor», «Mayor a menor». «Quitar filtros» cuando hay filtros aplicados. | Acotar y ordenar el catálogo (RF03). |
| Carrito | «Tu carrito», «Continuar con el pedido», «Seguir comprando», «Quitar». | Pasar del carrito al pedido en un paso. |
| Pie de página | Categorías, contacto (WhatsApp y dirección), métodos de pago, redes sociales, Política de privacidad, Términos y condiciones, Política de cookies, Política de reembolso, Preguntas frecuentes y «Nosotros y el proyecto». | Información de ayuda y de confianza que no necesita estar en el menú. |
| Zona de administración | No existe en la tienda: el catálogo se administra en Google Sheets (ver nota de RF09 y RF10). | Separar las funciones del administrador de las del cliente (RNF07). |

### 2.12.9 Instrucciones y formularios (textos largos)
La primera tabla tiene dos columnas vacías. Dejarla con solo dos columnas: **Texto y dónde aparece** | **Contenido**.
Cambiar el texto de «Tratamiento de datos» por:
> Usamos tu nombre, teléfono, correo, ciudad y dirección solo para atender y enviar tu pedido por WhatsApp. No pedimos ni guardamos datos de pago en la página. Tratamos tu información según la Ley 1581 de 2012 de protección de datos personales. Consulta la Política de privacidad para más detalles.

Cambiar «Pago, entrega y cambios» por:
> El pago y la entrega se acuerdan por WhatsApp con NKL. Recibimos Nequi, Bre-B y transferencia a Davivienda. Primero te confirmamos el valor del envío (Coordinadora o Servientrega); después haces el pago y nos envías el comprobante. Si necesitas cambiar un producto, escríbenos dentro de los 5 días hábiles siguientes a la entrega y lo revisamos juntos.

> Antes de publicar el plazo de 5 días hábiles en el documento, confirmen que coincide con la Política de reembolso de la tienda.

---

## 2.13 Diseño de interfaz gráfica (sección nueva)

### 2.13.1 Bocetos iniciales o ideas de diseño
Los primeros bocetos se hicieron a mano y en papel, pensando primero en el celular. Las ideas principales fueron:

| Idea | Decisión de diseño | Por qué |
|---|---|---|
| Fondo oscuro con detalles dorados | Fondo negro (#0A0A0A), acentos en ámbar y textos en blanco. | Coincide con el logo (corona dorada) y da un estilo urbano y elegante. |
| Portada con imagen grande | Carrusel de 3 diapositivas con un mensaje corto y un solo botón. | Presenta la marca y lleva directo al catálogo. |
| Categorías con fotos | Tres tarjetas grandes: Mujer, Hombre y Accesorios. | Se reconocen de un vistazo, sin leer. |
| Subcategorías en círculos | Fotos redondas con el nombre debajo (por ejemplo, «Gorras planas»). | Separan bien los tipos de prenda y se tocan fácil con el dedo. |
| Tarjetas de producto simples | Foto, nombre, precio en ámbar, tallas y corazón de favoritos. | Lo que la persona necesita para decidir si abre el producto. |
| Pedido en dos pasos | Carrito → formulario de datos → WhatsApp con el pedido escrito. | Es el flujo que NKL ya usa con sus clientes. |
| Ayuda siempre a mano | Botón flotante de WhatsApp y de accesibilidad. | Resolver dudas sin buscar el contacto. |

> Si tienen fotos de los bocetos en papel, insértenlas aquí con el pie «Figura 8. Boceto inicial de…».

### 2.13.2 Wireframes y mockups
Los mockups son capturas de la tienda funcionando, tomadas el 3 de diciembre de 2026 (archivos en `docs/mockups/`):

| Figura | Archivo | Pantalla |
|---|---|---|
| Figura 9 | `01-inicio-computador.jpg` | Inicio en computador: barra de avisos, menú, carrusel «Tu regla, tu estilo». |
| Figura 10 | `02-catalogo-computador.jpg` | Lista de productos (Hombre · Deportivo) con «Ordenar por» y etiqueta de descuento. |
| Figura 11 | `03-producto-computador.jpg` | Ficha de producto: migas de pan, precio con descuento, selector de talla y guía de tallas. |
| Figura 12 | `04-carrito-computador.jpg` | Carrito con cantidades, «Quitar», ahorro, total y aviso de que el envío se confirma por WhatsApp. |
| Figura 13 | `05-finalizar-pedido-computador.jpg` | Formulario «Finalizar pedido» con el resumen «Tu pedido». |
| Figura 14 | `06-errores-formulario-pedido.jpg` | Mensajes de error del formulario debajo de cada campo. |
| Figura 15 | `07-inicio-celular.jpg` | Inicio en celular: botón de menú, carrusel y barra de confianza. |
| Figura 16 | `08-producto-celular.jpg` | Ficha de producto en celular. |

**Wireframe de la ficha de producto (estructura, sin estilo):**
```
┌──────────────────────────────────────────────┐
│ [Barra de avisos]                            │
│ [☰] [Logo]                  [🔍] [♡] [🛒 n]  │
├──────────────────────────────────────────────┤
│ [← Volver a <subcategoría>]                  │
│ Inicio › Categoría › Subcategoría › Producto │
│ ┌───────────────┐  CATEGORÍA · SUBCATEGORÍA  │
│ │               │  NOMBRE DEL PRODUCTO   [♡] │
│ │     FOTO      │  Descripción corta          │
│ │  (galería)    │  $ Precio  ~~$ Antes~~      │
│ └───────────────┘  TALLA  [S] [M] [L]         │
│  [mini][mini]      Guía de tallas             │
│                    COLOR  [Negro] [Azul]      │
│                    [-] 1 [+]                  │
│                    [ AGREGAR AL CARRITO ]     │
├──────────────────────────────────────────────┤
│ También te puede gustar: [tarjeta]x4         │
└──────────────────────────────────────────────┘
```

**Wireframe del flujo de pedido:**
```
Carrito                    Finalizar pedido               WhatsApp
┌────────────────┐  →  ┌────────────────────────┐  →  ┌─────────────────┐
│ Producto  [-1+]│     │ Nombre y apellido      │     │ Mensaje listo:  │
│ Quitar         │     │ Teléfono / WhatsApp    │     │ productos,      │
│ TOTAL $        │     │ Correo   Ciudad  Dir.  │     │ tallas, total,  │
│ [CONTINUAR]    │     │ Método de pago (radio) │     │ datos de envío  │
│ [Seguir compr.]│     │ [✓] Acepto términos    │     │ y método de pago│
└────────────────┘     │ [ENVIAR POR WHATSAPP]  │     └─────────────────┘
                       └────────────────────────┘
```

---

# Etapa 3. Desarrollo

## 3.1 Casos de uso
Descripción de los casos de uso implementados en el prototipo. Los diagramas están en 2.5.

| Caso de uso | CU01 – Explorar catálogo |
|---|---|
| Actor | Cliente |
| Requisitos | RF01, RF03, RF04 |
| Precondición | La tienda cargó el catálogo desde Google Sheets. |
| Flujo principal | 1. El cliente entra al inicio. 2. Elige Mujer, Hombre o Accesorios. 3. El sistema muestra las subcategorías con foto. 4. El cliente elige una subcategoría. 5. El sistema muestra los productos con foto, nombre, precio y tallas. 6. El cliente puede ordenar por precio. |
| Flujo alterno | Si el catálogo no se pudo cargar la primera vez, se muestra «No pudimos cargar el catálogo. Revisa tu conexión e inténtalo de nuevo.» con el botón «Reintentar». |
| Postcondición | El cliente ve la lista de productos que le interesa. |

| Caso de uso | CU02 – Buscar productos |
|---|---|
| Actor | Cliente |
| Requisitos | RF02, RF08 |
| Precondición | El catálogo está cargado. |
| Flujo principal | 1. El cliente presiona la lupa. 2. Escribe un nombre o palabra clave. 3. El sistema muestra «Resultados para "…"» con los productos que coinciden. |
| Flujo alterno | Si no hay coincidencias, se muestra «No hay productos con esos filtros.» y el botón «Quitar filtros». |
| Postcondición | El cliente encuentra el producto o sabe que no hay coincidencias. |

| Caso de uso | CU03 – Ver detalle y agregar al carrito |
|---|---|
| Actor | Cliente |
| Requisitos | RF04, RF05 |
| Precondición | El producto existe en el catálogo. |
| Flujo principal | 1. El cliente abre un producto. 2. El sistema muestra fotos, precio, tallas, colores y guía de tallas. 3. El cliente elige talla, color y cantidad. 4. Presiona «Agregar al carrito». 5. El sistema muestra «Producto agregado al carrito» y aumenta el contador. |
| Flujo alterno | Si la talla está agotada, su botón aparece desactivado. Si todo el producto está agotado, se muestra la insignia «Agotado» y no se puede agregar. |
| Postcondición | El producto queda en el carrito y se guarda en el navegador. |

| Caso de uso | CU04 – Gestionar carrito |
|---|---|
| Actor | Cliente |
| Requisitos | RF05 |
| Precondición | Hay al menos un producto en el carrito. |
| Flujo principal | 1. El cliente abre el carrito. 2. Cambia cantidades con «−» y «+» o presiona «Quitar». 3. El sistema recalcula el ahorro y el total. |
| Flujo alterno | Si el carrito queda vacío, se muestra «Tu carrito está vacío» y el botón «Ver catálogo». |
| Postcondición | El carrito refleja lo que el cliente quiere pedir. |

| Caso de uso | CU05 – Enviar pedido por WhatsApp |
|---|---|
| Actor | Cliente; WhatsApp (actor externo) |
| Requisitos | RF06, RF08 |
| Precondición | El carrito tiene productos. |
| Flujo principal | 1. El cliente presiona «Continuar con el pedido». 2. Escribe nombre y apellido, teléfono, correo, ciudad, dirección y observaciones. 3. Elige Nequi, Bre-B o Davivienda. 4. Acepta términos y política de privacidad. 5. Presiona «Enviar pedido por WhatsApp». 6. El sistema abre WhatsApp con el pedido escrito y muestra «Casi listo, falta un paso». |
| Flujo alterno | Si falta un dato o no es válido, se muestra el error debajo del campo y no se abre WhatsApp. |
| Postcondición | NKL recibe el pedido completo por WhatsApp. |

| Caso de uso | CU06 – Contactar a la tienda |
|---|---|
| Actor | Cliente; WhatsApp |
| Requisitos | RF07 |
| Flujo principal | 1. El cliente presiona el botón flotante «Escríbenos por WhatsApp» o el número del pie de página. 2. Se abre WhatsApp con un mensaje de saludo. |
| Postcondición | El cliente queda en conversación con NKL. |

| Caso de uso | CU07 – Administrar catálogo (versión actual) |
|---|---|
| Actor | Administrador (propietario de NKL) |
| Requisitos | RF09 (cubierto con Google Sheets); RF10 pendiente |
| Flujo principal | 1. El administrador abre la hoja de Google Sheets con su cuenta. 2. Agrega o edita una fila (código, nombre, categoría, subcategoría, precio, tallas y stock, colores, imagen). 3. Pone el stock en 0 para marcar un agotado. 4. En máximo 2 minutos la tienda muestra el cambio. |
| Flujo alterno | Si una fila tiene un dato inválido (por ejemplo, precio con letras), la tienda omite ese producto y avisa en la consola del navegador; el resto del catálogo sigue funcionando (RNF12). |

## 3.2 Diseño de base de datos
La tienda no usa una base de datos tradicional. Los datos se guardan en dos lugares:

**A. Catálogo en Google Sheets** (una fila por producto; la hoja se publica como CSV):

| Columna | Tipo | Obligatoria | Descripción | Ejemplo |
|---|---|---|---|---|
| codigo | Número | Sí | Identificador único del producto. | 51 |
| nombre | Texto | Sí | Nombre que ve el cliente. | Pantaloneta Track |
| categoria | Texto | Sí | Hombre, Mujer o Accesorios. | Hombre |
| subcategoria | Texto | Sí | Tipo de prenda. | Deportivo |
| precio | Número | Sí | Precio en pesos, sin puntos. | 70000 |
| descripcion | Texto | No | Descripción corta. | Pantaloneta para hombre. |
| talla | Texto | Sí | Talla de esa fila (una fila por talla y color). | Talla L |
| color | Texto | No | Color de esa fila. | Negro |
| stock | Número | Sí | Unidades de esa talla y color. **Si la celda queda vacía, se toma como 0 y la tienda muestra el producto (o esa talla) como «Agotado».** | 1 |
| imagen | Texto | Sí | Nombre del archivo o enlace de la foto principal. | pantaloneta-track.jpg |
| imagen2 / imagenes | Texto | No | Fotos adicionales. | foto2.jpg, foto3.jpg |
| descuento | Número | No | Porcentaje de descuento. | 10 |
| precio_antes | Número | No | Precio antes del descuento. | 70000 |

**B. Datos guardados en el navegador del cliente** (localStorage; no salen del dispositivo):

| Clave | Qué guarda | Requisito |
|---|---|---|
| nkl-cart | Productos del carrito (producto, talla, color, cantidad). | RNF06 |
| nkl-favorites | Productos marcados con el corazón. | — |
| nkl-recently-viewed | Últimos productos vistos. | — |
| nkl-catalog-csv | Copia del catálogo para abrir rápido la siguiente vez. | RNF10, RNF12 |
| nkl-cookie-consent | Que la persona leyó el aviso de almacenamiento. | Ley 1581 |
| nkl-accesibilidad | Opciones elegidas en el panel de accesibilidad. | RNF04 |

Los datos personales del formulario de pedido **no se guardan**: solo se escriben en el mensaje de WhatsApp (RNF08).

## 3.3 Codificación
Estructura del código (`src/`):

| Carpeta | Contenido |
|---|---|
| `pages/` | Una página por ruta: Home (inicio y catálogo), ProductDetail, Cart, Checkout, FavoritesPage, FAQ, About, NotFound y `legal/` (privacidad, términos, cookies, reembolso). |
| `components/` | Piezas reutilizables: Header, Footer, Hero, ProductCard, ProductGallery, ProductRail, QuickAdd, SearchPanel, Filters, HeartButton, PriceTag, AnnouncementBar, TrustBar, CookieConsent, WhatsAppButton, AccessibilityPanel, RouteAnnouncer, etc. |
| `context/` | Estado compartido: catálogo (ProductsProvider), carrito, favoritos, vistos recientemente y avisos (toasts). |
| `data/` | Configuración de la tienda (WhatsApp, métodos de pago, enlace de la hoja), lectura del CSV (parseCatalog), fotos (resolveImage), inventario y datos legales. |
| `hooks/` | useDocumentTitle: cambia el título de la pestaña en cada página. |

Rutas de la tienda: `/`, `/producto/:id`, `/carrito`, `/checkout`, `/favoritos`, `/preguntas-frecuentes`, `/nosotros`, `/politica-de-privacidad`, `/terminos-y-condiciones`, `/politica-de-cookies`, `/politica-de-reembolso` y `*` (página 404).

Ejemplo de código (armado del mensaje de WhatsApp, `pages/Checkout.jsx`):
```js
const message = buildMessage(detailed, total, form, payment)
const url = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`
window.open(url, "_blank")
```

## 3.4 Integración
| Servicio | Cómo se integra | Qué pasa si falla |
|---|---|---|
| Google Sheets | La tienda descarga la hoja como CSV al abrir, cada 2 minutos y al volver a la pestaña. | Usa la última copia guardada; si no hay copia, muestra «No pudimos cargar el catálogo…» con «Reintentar». |
| Cloudinary | Si una foto no está en el proyecto, se pide a Cloudinary con tamaño y formato automáticos. | El producto se sigue mostrando; solo falta la foto. |
| WhatsApp | Enlace `wa.me` con el pedido escrito; botón flotante con saludo. | Si WhatsApp no abre, la pantalla «Casi listo» permite intentarlo de nuevo. |
| Google Fonts | Carga Anton y Poppins. | Se usa una fuente del sistema y el texto sigue legible. |

---

# Etapa 4. Pruebas

> Los casos marcados como **verificado** se ejecutaron en el entorno local (`npm run dev`) el 3 de diciembre de 2026, en Chromium, a 800 px y 375 px de ancho. El integrante que los repita debe escribir su nombre en «Probador» y pegar su captura.

## 4.1 Módulo 1: Catálogo y búsqueda
Muestra los productos por categoría y subcategoría, permite buscar, filtrar y ordenar.

### 4.1.1 Casos de prueba planteados
| No. | Caso de uso | Prueba | Resultado |
|---|---|---|---|
| CP01 | CU01 | Ver productos de una subcategoría | Verificado: coincide |
| CP02 | CU02 | Buscar con resultados («gorra») | Verificado: coincide |
| CP03 | CU02 | Buscar sin resultados («zzzxq») | Verificado: coincide parcialmente |
| CP04 | CU01 | Ordenar por precio de menor a mayor | Pendiente |

### 4.1.2 CU02. Buscar productos – Prueba No. 2 (sin resultados)
| INFORMACIÓN GLOBAL DEL CASO DE PRUEBA | |
|---|---|
| Caso de prueba No. | CP03 |
| Versión de ejecución | Prototipo local, 3 de diciembre de 2026 |
| Fecha de ejecución | 3 de diciembre de 2026 |
| Caso de uso | CU02 – Buscar productos |
| Módulo del sistema | Catálogo y búsqueda |
| Descripción | Comprobar que, si ningún producto coincide, la tienda lo explica y ofrece una salida. |
| Precondiciones | El catálogo está cargado. |
| Pasos | 1. Presionar la lupa. 2. Escribir «zzzxq». 3. Presionar Enter. |

| Campo | Valor | Tipo | Escenario | Respuesta esperada | Coincide |
|---|---|---|---|---|---|
| Búsqueda | zzzxq | Texto | Sin coincidencias | «No encontramos productos para "zzzxq". Revisa cómo lo escribiste o explora las categorías.» (2.12.8) | **No del todo** |

| | |
|---|---|
| Postcondiciones | La página sigue funcionando y muestra «Quitar filtros» y «Vistos recientemente». |
| Resultado obtenido | Se muestra «Resultados para "zzzxq"» y el mensaje «No hay productos con esos filtros.» |
| Defectos y desviaciones | El texto no es el del manual de estilo y no dice cuántos resultados hay (HU 2, criterio 1). |
| Veredicto | Aprobado con observaciones |
| Observaciones | Cambiar el mensaje al texto de 2.12.8 y mostrar la cantidad de resultados. |
| Probador | (nombre del integrante) |
| Captura | (insertar captura) |

### 4.1.3 Módulo 2: Carrito y pedido
Permite agregar productos, cambiar cantidades, llenar los datos de envío y enviar el pedido por WhatsApp.

#### Casos de prueba planteados
| No. | Caso de uso | Prueba | Resultado |
|---|---|---|---|
| CP05 | CU03 | Agregar un producto con talla al carrito | Verificado: coincide (el contador del carrito pasa a 1) |
| CP06 | CU04 | El carrito se conserva al recargar la página | Verificado: coincide |
| CP07 | CU05 | Enviar el formulario vacío | Verificado: coincide |
| CP08 | CU05 | Enviar con celular inválido («12345») | Pendiente |
| CP09 | CU05 | Enviar con datos válidos y ver el mensaje en WhatsApp | Pendiente (requiere celular con WhatsApp) |

#### CU05. Enviar pedido por WhatsApp – Prueba No. 1 (formulario vacío)
| INFORMACIÓN GLOBAL DEL CASO DE PRUEBA | |
|---|---|
| Caso de prueba No. | CP07 |
| Versión de ejecución | Prototipo local, 3 de diciembre de 2026 |
| Fecha de ejecución | 3 de diciembre de 2026 |
| Caso de uso | CU05 – Enviar pedido por WhatsApp |
| Módulo del sistema | Carrito y pedido |
| Descripción | Comprobar que el formulario no deja enviar el pedido sin los datos obligatorios y explica qué falta. |
| Precondiciones | Hay 1 producto en el carrito (Pantaloneta Track, talla XL). |
| Pasos | 1. Ir a «Finalizar pedido». 2. Dejar todos los campos vacíos. 3. Presionar «Enviar pedido por WhatsApp». |

| Campo | Valor | Tipo | Escenario | Respuesta esperada | Coincide |
|---|---|---|---|---|---|
| Nombre y apellido | (vacío) | Texto | Obligatorio | «Escribe tu nombre y apellido» | Sí |
| Teléfono / WhatsApp | (vacío) | Texto | Obligatorio | «Ingresa un celular colombiano válido de 10 dígitos que empiece por 3» | Sí |
| Correo electrónico | (vacío) | Texto | Obligatorio | «Escribe un correo electrónico válido» | Sí |
| Ciudad | (vacío) | Texto | Obligatorio | «Escribe tu ciudad» | Sí |
| Dirección | (vacío) | Texto | Obligatorio | «Escribe tu dirección completa» | Sí |
| Términos | Sin marcar | Casilla | Obligatorio | «Debes aceptar los términos y la política de privacidad para continuar» | Sí |

| | |
|---|---|
| Postcondiciones | No se abre WhatsApp. El carrito sigue igual. |
| Resultado obtenido | Cada campo muestra su mensaje en rojo debajo, en lenguaje sencillo y sin culpar a la persona. |
| Defectos y desviaciones | Ninguno. |
| Veredicto | Aprobado |
| Probador | (nombre del integrante) |
| Captura | `docs/mockups/06-errores-formulario-pedido.jpg` |

## 4.2 Validación de enlaces
| Enlace | Destino | Estado |
|---|---|---|
| Logo | Inicio | Verificado |
| Hombre, Mujer, Accesorios, Ofertas | Catálogo filtrado | Verificado (Hombre); revisar los demás |
| Migas de pan y «Volver a …» | Página anterior | Verificado en ficha de producto |
| Carrito → «Continuar con el pedido» | /checkout | Verificado |
| Política de privacidad, Términos, Cookies, Reembolso, Preguntas frecuentes, Nosotros | Páginas legales y de ayuda | Pendiente |
| Instagram, Facebook, TikTok | Redes de NKL (pestaña nueva) | Pendiente |
| WhatsApp (flotante y pie de página) | wa.me/573181703367 | Pendiente |
| Dirección que no existe (/ruta-que-no-existe) | Página 404 «Esta página no existe» con «Ir al catálogo» | Verificado |

Herramienta sugerida para completar: W3C Link Checker (validator.w3.org/checklink) cuando la tienda esté publicada.

## 4.3 Validación de la resolución
| Dispositivo | Ancho | Resultado |
|---|---|---|
| Celular | 375 px | Verificado: menú en botón, 2 columnas de productos, botones fáciles de tocar, sin desplazamiento horizontal (`07-inicio-celular.jpg`, `08-producto-celular.jpg`). |
| Computador pequeño | 800 px | Verificado: menú visible, 3 columnas de productos. |
| Tableta | 768 px | Pendiente |
| Computador | 1366 px y 1920 px | Pendiente |
| Zoom del navegador al 200 % | — | Pendiente (WCAG 1.4.4) |

## 4.4 Validación de navegadores
| Navegador | Versión | Resultado |
|---|---|---|
| Chromium / Google Chrome | Reciente | Verificado en celular y computador |
| Microsoft Edge | Reciente | Pendiente |
| Mozilla Firefox | Reciente | Pendiente |
| Safari (iPhone) | Reciente | Pendiente |

## 4.5 Validación de la seguridad
| Aspecto | Cómo está | Estado |
|---|---|---|
| Datos de pago | La tienda no pide ni guarda datos de tarjetas ni cuentas del cliente (RNF08). | Cumple |
| Datos personales | Los datos del pedido no se guardan: solo viajan en el mensaje de WhatsApp. Hay aviso de privacidad y casilla de aceptación (Ley 1581 de 2012). | Cumple |
| Validación de formularios | Nombre, celular colombiano, correo, ciudad y dirección se validan antes de enviar. | Cumple |
| Enlaces externos | Los enlaces que abren pestaña nueva usan `rel="noreferrer"`. | Cumple |
| Apertura de WhatsApp | `window.open(url, "_blank")` sin `noopener`. | Mejora menor: agregar `"noopener"` |
| Contenido inyectado | El código no usa `dangerouslySetInnerHTML` ni `eval`; React escapa los textos del catálogo. | Cumple |
| HTTPS | Depende del hosting (RNF09). | Pendiente al publicar |
| Acceso al catálogo | Solo quien tiene la cuenta de Google del dueño puede editar la hoja. | Cumple |

## 4.6 Evaluación del prototipo y test de usabilidad
**Participantes:** 5 personas que podrían comprar en NKL (según los perfiles de 2.12.1), con su celular.
**Duración:** 15 minutos por persona. **Moderador:** un integrante lee las tareas; otro toma notas.

| Tarea | Éxito si… | Mide |
|---|---|---|
| T1. Encuentra una gorra plana y dime su precio. | Llega en menos de 1 minuto sin ayuda. | RF01, RNF01 |
| T2. Busca un jean de tu talla. | Usa búsqueda o filtros y encuentra uno. | RF02, RF03 |
| T3. Agrega una pantaloneta talla L al carrito. | Elige talla y ve la confirmación. | RF04, RF05 |
| T4. Cambia la cantidad a 2 y luego quítala. | Lo hace sin preguntar. | RF05 |
| T5. Haz el pedido hasta antes de enviarlo por WhatsApp. | Llena el formulario y entiende que no paga en la página. | RF06, RNF08 |
| T6. ¿Dónde preguntarías por tu talla? | Señala WhatsApp o la guía de tallas. | RF07 |

**Preguntas al final:** ¿Qué fue lo más fácil? ¿Qué te confundió? ¿Hubo algún texto que no entendieras? ¿Comprarías aquí? (escala de 1 a 5).

**Tabla de resultados (llenar al aplicar la prueba):**
| Participante | T1 | T2 | T3 | T4 | T5 | T6 | Tiempo total | Comentarios |
|---|---|---|---|---|---|---|---|---|
| P1 | | | | | | | | |
| P2 | | | | | | | | |
| P3 | | | | | | | | |
| P4 | | | | | | | | |
| P5 | | | | | | | | |

---

# Etapa 5. Lanzamiento

## 5.1 Plan de mantenimiento y actualizaciones
| Tarea | Quién | Cada cuánto |
|---|---|---|
| Actualizar precios, stock y productos en la hoja de Google Sheets | Propietario de NKL | Cuando cambie el inventario |
| Revisar que no haya avisos de filas con errores (precio inválido) y que cada fila tenga su stock: vacío = agotado | Equipo | Cada semana durante el curso |
| Subir fotos nuevas a Cloudinary o a la carpeta del proyecto | Equipo o propietario | Con cada producto nuevo |
| Actualizar dependencias (`npm outdated`, `npm update`) y volver a probar | Desarrollo | Cada mes |
| Revisar textos legales y datos del negocio (`src/data/legalConfig.js`) | Documentación y propietario | Cada 6 meses o si cambian los datos |
| Copia de seguridad de la hoja del catálogo (Archivo › Descargar › .xlsx) | Propietario | Cada mes |

Mejoras previstas para una siguiente versión: inicio de sesión y panel de administración propios (RF09 y RF10), cantidad de resultados en búsquedas, filtro por rango de precio y textos centralizados en un solo archivo (RNF15).

## 5.2 Documentación del usuario
**Cómo comprar en NKL**
1. **Explora.** Elige Hombre, Mujer, Accesorios u Ofertas, o presiona la lupa y escribe lo que buscas.
2. **Elige tu talla.** Abre el producto, mira las fotos, revisa la guía de tallas y elige talla y color.
3. **Agrégalo al carrito.** Puedes seguir comprando y cambiar las cantidades cuando quieras.
4. **Llena tus datos.** En el carrito presiona «Continuar con el pedido», escribe tus datos de envío y elige cómo vas a pagar.
5. **Envía tu pedido por WhatsApp.** Se abre una conversación con NKL con tu pedido ya escrito. Solo presiona enviar.
6. **Confirma con NKL.** Te respondemos con el valor del envío. Después pagas por Nequi, Bre-B o Davivienda y nos envías el comprobante.

En la página no se hace ningún pago. Si tienes dudas, usa el botón verde de WhatsApp.

**Opciones de accesibilidad:** presiona el botón azul (o Alt + A) para agrandar el texto, aumentar el contraste, usar una letra más fácil de leer, resaltar enlaces, agrandar el cursor, escuchar la página en voz alta o detener las animaciones.

## 5.3 Manual del sistema
**Requisitos:** Node.js 20 o superior y npm.

| Acción | Comando |
|---|---|
| Instalar dependencias | `npm install` |
| Abrir en modo desarrollo | `npm run dev` (abre http://localhost:5173) |
| Revisar el código | `npm run lint` |
| Generar la versión para publicar | `npm run build` (crea la carpeta `dist/`) |
| Probar la versión final | `npm run preview` |

**Configuración (`src/data/config.js`):**
- `whatsapp`: número que recibe los pedidos, formato 57 + número sin espacios.
- `PAYMENT_METHODS`: métodos de pago y sus datos.
- `SHEET_CSV_URL`: enlace de la hoja publicada como CSV (Archivo › Compartir › Publicar en la web › CSV).
- `CLOUDINARY_CLOUD`: nombre de la cuenta de fotos.

**Cómo agregar un producto:** escribir una fila nueva en la hoja con las columnas de 3.2. Escribir una fila por cada talla y color, con sus unidades en `stock` (si se deja vacío, sale «Agotado»; para marcar algo como agotado, poner 0). En `imagen` poner el nombre del archivo de la foto. La tienda muestra el producto en máximo 2 minutos.

**Cómo publicar:** subir el contenido de `dist/` a un hosting estático con HTTPS (por ejemplo Netlify, Vercel o GitHub Pages) y configurar que todas las rutas carguen `index.html`, para que funcionen direcciones como `/producto/51`.

---

# Anexos

## Librerías
| Librería | Versión | Uso |
|---|---|---|
| react, react-dom | 19.2 | Interfaz |
| react-router-dom | 7.18 | Navegación entre páginas |
| tailwindcss, @tailwindcss/vite | 4.3 | Estilos |
| vite, @vitejs/plugin-react | 8.3 / 6.1 | Servidor de desarrollo y compilación |
| eslint y plugins de React | 10.10 | Revisión del código |
| xlsx | 0.18 | Script para convertir el inventario de Excel |

## Codificación
Repositorio o carpeta del proyecto: `nkl-prototipo` (pegar aquí el enlace de GitHub cuando lo suban).

## Resultados de la evaluación automática del sitio web
Pendiente: pasar W3C Validator (validator.w3.org), TAW (tawdis.net) y Lighthouse (Chrome › Herramientas de desarrollo › Lighthouse) y pegar aquí las capturas con la puntuación de accesibilidad y rendimiento.

## Entrevista, encuesta y pruebas
Pegar aquí el acta de la entrevista con Nicolás, las respuestas de la encuesta corta y la tabla llena del test de usabilidad (4.6).

---

# Bibliografía
- W3C. (2018). *Web Content Accessibility Guidelines (WCAG) 2.1*. https://www.w3.org/TR/WCAG21/
- Nielsen, J. (2020). *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/
- Congreso de la República de Colombia. (2012). *Ley Estatutaria 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales*.
- Podmajersky, T. (2019). *Strategic Writing for UX*. O'Reilly Media.
- Yifrah, K. (2017). *Microcopy: The Complete Guide*. Nemala.
- Meta. (2026). *React documentation*. https://react.dev
- Vite. (2026). *Vite documentation*. https://vite.dev
- Tailwind Labs. (2026). *Tailwind CSS documentation*. https://tailwindcss.com/docs

---

# 1. Datos de entrega
| | |
|---|---|
| Proyecto | NKL Store |
| Módulo | (Catálogo y búsqueda / Carrito y pedido) |
| Fecha de entrega | (fecha) |
| Responsable de entrega | (nombre del integrante) |
| Requerimiento | (por ejemplo: RF06 – Confirmar pedido por WhatsApp) |
| Historia de usuario | (por ejemplo: HU 6 – Confirmar pedido por WhatsApp) |
| Información de funcionalidad | (por ejemplo: el cliente revisa su carrito, llena sus datos de envío, elige el método de pago y la tienda abre WhatsApp con el pedido escrito para que NKL confirme el envío y el pago.) |

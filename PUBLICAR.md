# Cómo publicar NKL Store

## 1. Generar la tienda
```
npm install
npm run build
```
Se crea la carpeta `dist/`. **Eso es lo único que se sube al hosting.**

## 2. Subirla a Netlify (gratis, con HTTPS)

**Primera vez**
1. Crear una cuenta en netlify.com. Lo ideal es que sea **con el correo de Nicolás**,
   para que la tienda quede a su nombre.
2. Entrar a **app.netlify.com/drop** y arrastrar la carpeta `dist/` completa.
3. Netlify da una dirección tipo `nombre-raro-123.netlify.app`. Para cambiarla:
   *Site configuration → Change site name* → por ejemplo `nkl-store`
   (queda `https://nkl-store.netlify.app`).

**Cuando se cambie algo del código** (textos, diseño, fotos del proyecto)
1. `npm run build`
2. En Netlify: *Deploys* → arrastrar otra vez la carpeta `dist/`.

**Lo que NO necesita volver a subirse:** productos, precios, stock y ofertas.
Eso sale de la hoja de Google Sheets y la tienda lo lee sola cada vez que alguien entra.

Los archivos `public/_redirects`, `public/_headers` y `netlify.toml` ya dejan listo:
que `/producto/5` funcione al recargar y que las fotos se guarden en el celular
del cliente para que la tienda abra más rápido la segunda vez.

## 3. Cuando compren el dominio (ej. nklstore.co)
En Netlify: *Domain management → Add a domain*, y seguir los pasos que muestra
(cambiar los DNS donde se compró el dominio). El HTTPS se activa solo.

- En `index.html`, cambiar `content="/og-image.jpg"` por la dirección completa
  (`https://nklstore.co/og-image.jpg`). WhatsApp y Facebook solo muestran la foto
  al compartir el enlace si la dirección es completa.
- Agregar al final de `public/robots.txt`: `Sitemap: https://nklstore.co/sitemap.xml`
  y crear el sitemap (pedírselo a quien mantenga la página).

## 4. Antes de publicar, confirmar con Nicolás
- `src/data/config.js`: número de WhatsApp y cuenta de Davivienda.
- `src/data/legalConfig.js`: nombre legal, NIT/CC y dirección.
- Que la hoja de Google Sheets del catálogo esté en la cuenta de Google de Nicolás.

## Carpetas que NO se publican
- `respaldo/`: la sección académica «Nosotros» y archivos sobrantes de la plantilla.
- `docs/`: documentación del curso.
- `src/assets/images/`: fotos originales en alta calidad (la tienda usa las de
  `src/assets/optimized-images/`).

## 5. Cómo agregar un producto nuevo (sin tocar el código)

**1. Subir la foto a Cloudinary** (cuenta `jblgkfxe`)
- Antes de subirla, ponerle al archivo un nombre sencillo: minúsculas, sin tildes,
  con guiones. Ejemplo: `gorra-plana-roja.jpg`.
- En Cloudinary: *Media Library → Upload*.
- Abrir la foto subida y mirar su **Public ID**. Debe decir `gorra-plana-roja`.
  Si Cloudinary le agregó letras al final (`gorra-plana-roja_x7k2p`), copiar ese
  Public ID completo.

**2. Escribir la fila en la hoja de Google Sheets**
Una fila por cada talla y color:

| codigo | nombre | categoria | subcategoria | precio | descripcion | talla | color | stock | imagen |
|---|---|---|---|---|---|---|---|---|---|
| 200 | Gorra Plana Roja | Accesorios | Gorras planas | 60000 | Gorra plana ajustable. | Única | Rojo | 3 | gorra-plana-roja.jpg |

- `codigo`: un número que no use otro producto. Las tallas y colores del mismo
  producto llevan el **mismo** código.
- `precio`: solo números, sin puntos ni signo $.
- `stock`: unidades. Vacío o 0 = «Agotado».
- `imagen`, cualquiera de estas formas funciona:
  - `gorra-plana-roja.jpg`: el nombre del archivo (mayúsculas y espacios no importan).
  - `gorra-plana-roja_x7k2p`: el Public ID exacto de Cloudinary, **sin** `.jpg`.
  - Un enlace completo que empiece por `https://`.

**3. Esperar** hasta 2 minutos (Google tarda en publicar la hoja) y recargar la tienda.
No hay que volver a subir nada a Netlify.

Si el producto sale sin foto: el nombre de la columna `imagen` no coincide con el
Public ID de Cloudinary. Revisar letra por letra.

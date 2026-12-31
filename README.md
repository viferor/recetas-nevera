# Recetas de mi nevera

Aplicación web gratuita que lee una captura del carro o la lista de Mercadona y abre en Cookidoo las recetas de Thermomix que llevan los alimentos elegidos.

- Sin inteligencia artificial de pago, sin cuentas y sin servidor.
- Las capturas se leen en el propio dispositivo con [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0). No se envían a ningún sitio.
- Un catálogo propio de ideas de platos se cruza con la lista y enlaza a la búsqueda de cada plato en Cookidoo.
- La lista se guarda solo en el navegador.
- No tiene relación con Mercadona, Vorwerk ni Cookidoo.

Es una web estática: se publica con GitHub Pages desde la rama `main`, carpeta raíz. Al cambiar algún archivo, sube el número de versión de `sw.js`.

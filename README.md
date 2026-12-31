# Recetas de mi nevera

Aplicación web gratuita que lee una captura del carro o la lista de Mercadona y abre en Cookidoo las recetas de Thermomix que llevan los alimentos elegidos.

- Sin inteligencia artificial de pago, sin cuentas y sin servidor.
- Las capturas se leen en el propio dispositivo con [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0). No se envían a ningún sitio.
- 147 recetas propias para Thermomix TM6 se cruzan con la lista, con filtros y orden. Cada plato enlaza además a su búsqueda en Cookidoo.
- La lista se guarda solo en el navegador.
- No tiene relación con Mercadona, Vorwerk ni Cookidoo.

Es una web estática: se publica con GitHub Pages desde la rama `main`, carpeta raíz. Al cambiar algún archivo, sube el número de versión de `sw.js`.

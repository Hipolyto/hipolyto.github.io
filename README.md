# Hipolyto Obeso · Web personal

Sitio: https://hipolyto.github.io/

Portafolio en español con tarjetas, fondo oscuro y acentos turquesa. Presenta un perfil de ingeniería de IA, .NET y Azure sin listar empleadores ni clientes.

## Editar

- `index.html`: presentación, habilidades, enlaces y descripciones de proyectos.
- `styles.css`: diseño adaptable, colores y estados interactivos.
- `script.js`: relojes local/UTC, botón de acento y apertura del diálogo de proyectos.
- `assets/hipolyto.jpg`: foto tomada del perfil público de GitHub de Hipolyto.
- `favicon.svg`: icono del sitio.

Las descripciones de proyectos son resúmenes generales. No se publican los CV originales, nombres de empleadores, información interna ni métricas de clientes. Los enlaces a repositorios apuntan al perfil público de GitHub; no todos los proyectos descritos tienen repositorio público.

## Vista previa y publicación

Ejecuta `python3 -m http.server 8000` en la raíz del repositorio y abre `http://localhost:8000`.

GitHub Pages publica desde `main`, carpeta raíz (`/`). `.nojekyll` mantiene la publicación estática, sin compilación ni paquetes externos. Los relojes, el cambio de acento y el diálogo requieren JavaScript; el perfil y los enlaces a GitHub siguen disponibles sin él. `script.js` usa los identificadores de elementos definidos en `index.html`; deben conservarse al editar estas funciones.

## Enlaces de aplicaciones

`404.html`, `deeplinks.html` y `.well-known/` conservan su función existente. Deben mantenerse al modificar la portada personal.

# Hipolyto · Web personal

Sitio: https://hipolyto.github.io/

Web estática en español, adaptable a móvil y sin dependencias de compilación.

## Editar

- `index.html`: presentación, secciones y enlaces.
- `styles.css`: colores, tipografía y diseño adaptable.
- `favicon.svg`: icono del sitio.

Para una vista previa local, ejecuta `python3 -m http.server 8000` en la raíz del repositorio y abre `http://localhost:8000`.

## Publicar

GitHub Pages publica desde `main`, carpeta raíz (`/`). Los cambios enviados a esa rama se publican automáticamente. El archivo `.nojekyll` existente mantiene la publicación estática directa.

## Archivos de enlaces de aplicaciones

`404.html`, `deeplinks.html` y `.well-known/` conservan la configuración existente para enlaces de aplicaciones. La portada personal se sirve desde `index.html`; estos archivos tienen una función independiente y deben conservarse.

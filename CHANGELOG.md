# Changelog

Todos los cambios relevantes de este proyecto se documentan aquí.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado [SemVer](https://semver.org/lang/es/).

## [0.2.0] - 2026-12-20

### Añadido
- Pestaña **Rutina**: lista de tareas agrupadas por franja (mañana, tarde y noche) y formulario para crear, editar y borrar tareas.
- Cada tarea tiene nombre, franja, días de la semana, importancia (normal o importante) y la opción «solo días de trabajo».
- Barra de navegación inferior con las pestañas **Hoy** y **Rutina**. La pestaña Hoy es provisional: cuenta las tareas del día.
- **Aviso de novedades**: tras actualizarse, la app muestra una ventana con los cambios de la versión.
- Los datos se guardan en el dispositivo y sobreviven a las actualizaciones. Si estuvieran dañados, se conserva una copia antes de empezar de cero.

### Cambiado
- Si llega una actualización mientras hay un formulario abierto, la recarga se aplaza hasta salir de él para no perder lo escrito.

## [0.1.1] - 2026-12-20

### Cambiado
- Versión de prueba para comprobar que la actualización automática llega al iPhone sin reinstalar. Sin cambios visibles salvo el número de versión.

## [0.1.0] - 2026-12-20

### Añadido
- Esqueleto de la aplicación instalable (PWA): pantalla inicial, manifiesto, iconos y service worker.
- Sistema de actualización automática: la app busca versión nueva al abrirse y se recarga sola.
- Publicación automática en GitHub Pages.
- Documentación inicial: especificación, notas de trabajo y guías de diseño, datos y actualizaciones.

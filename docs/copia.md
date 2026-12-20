# Copia de seguridad y borrado del historial

Implementado en la 0.8.0 (`validarCopia`, `exportarCopia`, `restaurarCopia`, `borrarHistorial`, `pantallaCopia`, `enlaceCopia` en `app/app.js`). Se llega desde una fila «Copia de seguridad» en **Más** (`#/copia`; antes de la 0.9.0, desde Rutina; la pestaña activa es Más).

## Por qué
Los datos viven solo en el `localStorage` del móvil. Si el navegador los borra o se cambia de teléfono, se perderían tras un año de constancia. La copia es un archivo que la persona guarda donde quiera (en el iPhone, en la app Archivos).

## El archivo
`dailysil-copia-AAAA-MM-DD.json`, con este envoltorio:

```json
{ "app": "DailySil", "formato": 1, "exportado": "2026-12-20T10:00:00", "version": "0.8.0", "datos": { ...los datos de docs/datos.md... } }
```
`formato` es la versión del archivo (no la de la app): si cambia la forma del envoltorio habrá que subirla y escribir la migración. Una copia con `formato` mayor que el que entiende la app se rechaza con un aviso para actualizar.

## Guardar
- `exportarCopia` crea el archivo y, si el navegador lo permite (`navigator.canShare` con archivos), abre el **menú de compartir**; en el iPhone se elige «Guardar en Archivos». Si no, lo descarga con un enlace temporal.
- Si la persona cierra el menú de compartir no pasa nada y no se anota copia. Si sale bien, se guarda la fecha en `dailysil.copia.ultima` (clave aparte, no forma parte de los datos) y se muestra en la pantalla y en la fila de Más («Última copia: 20 dic»).
- No hay recordatorios automáticos.

## Restaurar
1. Se elige un archivo (`input type=file`, oculto tras un botón). Máximo 5 MB.
2. `validarCopia` lo comprueba **entero** y reconstruye cada dato con la forma esperada, sin fiarse del archivo: tareas (id único, nombre, franja válida, días 0 a 6, importante y soloTrabajo booleanos), `hechas`, `historial` (fechas válidas y sin repetir, tareas con sus campos), `cerradoHasta` y `libres` (los rangos sin tipo pasan a «sin trabajo»). Si algo no cuadra se rechaza la copia **entera** con un mensaje; nunca se importa a medias.
3. Se enseña una tarjeta con lo que contiene («Copia del 20 dic 2026. 3 tareas y 40 días de historial. Reemplazará lo que tienes ahora.») y dos botones, **Restaurar esta copia** y **Cancelar**. No cambia nada hasta confirmar.
4. Al confirmar, `restaurarCopia` guarda lo de antes en `dailysil.datos.v1.anterior`, pone los datos de la copia y llama a `cerrarDiasPasados`: los días entre `cerradoHasta` de la copia y hoy se cierran **como no hechos**, igual que cuando no se abre la app (decisión coherente con la constancia; la tarjeta avisa de cuántos son).

## Borrar historial
El bloque se llama «Empezar de cero» (para no confundirlo con la pestaña Historial).
Para empezar de cero tras las pruebas (uso real desde enero de 2027, ver `NOTAS.md`). En el mismo sitio, con doble toque («Borrar» y luego «Confirmar», que se desarma a los 3 segundos). `borrarHistorial` guarda antes lo de antes en `dailysil.datos.v1.anterior`, y vacía `historial` y `hechas` y pone `cerradoHasta` a `null`. **No toca la rutina ni los días libres.** Al abrir la app no se inventan días: el primer cierre es el de hoy.

## Recuperar algo borrado por error
`dailysil.datos.v1.anterior` contiene los datos justo antes de la última restauración o borrado. No hay botón para volver a ellos; se puede recuperar a mano copiando ese valor a `dailysil.datos.v1`. Solo guarda un nivel (cada operación lo sobrescribe).

## Pruebas
En la 0.8.0 se comprobó: ida y vuelta (lo exportado se vuelve a leer idéntico), 13 archivos defectuosos rechazados, copia mínima aceptada, restaurar con el selector de archivos real, cancelar sin cambios, copia antigua con aviso de días, guardar con el menú de compartir (simulado), con descarga y cancelado, y el borrado conservando rutina y días libres.

## Aviso de copia (0.10.0)
Hoy muestra una fila discreta «Guarda una copia» cuando pasan 30 días sin copia (o hay una semana de historial y nunca se hizo una). Ver `docs/hoy.md`. La copia incluye los campos nuevos (`pausadaDesde` de las tareas y `nota` de los días), y `validarCopia` los comprueba: `pausadaDesde` con formato de fecha, `nota` recortada a 200 caracteres.

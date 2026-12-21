# DailySil

Aplicación personal de rutinas diarias para el móvil. Muestra las tareas del día en cadena: no se pasa a la siguiente hasta completar la anterior. Guarda el historial para ver, a final de año, qué se ha cumplido y qué no.

**Estado:** en desarrollo. La versión actual (0.12.4) permite crear, ordenar y pausar tareas de la rutina, hacer cada día la cadena de tareas en la pantalla «Hoy», declarar días sin trabajo y libres de tareas, consultar el historial con un calendario del mes y notas por día, ver la racha y las estadísticas del año, y guardar y restaurar una copia de seguridad.

Web: <https://azucarete.github.io/dailysil/>

## Qué hace

- Tareas diarias en cadena, organizadas por franja (mañana, tarde y noche) y por día de la semana.
- Cada tarea se marca como importante o normal; las importantes se destacan.
- Tareas semanales fijas en un día concreto.
- Cierre de día: un día incompleto queda registrado como fallado y no puede modificarse después.
- Días libres y vacaciones, declarados con antelación y de dos tipos: sin trabajo (la rutina sigue contando, salvo las tareas de trabajo) y libres de tareas (sin rutina, ni fallo ni acierto).
- Racha, calendario y estadísticas anuales con círculos y gráficas (cumplimiento del año, por mes, por franja del día, por día de la semana, tareas que más se fallan y motivos de fallo), con un resumen de la semana los lunes.
- Pausar una tarea sin perder su historial, y añadir una nota y un motivo a un día cerrado.
- Copia de seguridad: guardar y restaurar los datos en un archivo, y borrar el historial de prueba.
- Modo claro, oscuro o automático (sigue al iPhone), que se elige en «Más», y una breve animación de inicio con el icono al abrir la app.

La especificación completa está en [ESPECIFICACION.md](ESPECIFICACION.md).

## Instalación en iPhone

1. Abrir <https://azucarete.github.io/dailysil/> en **Safari**.
2. Pulsar el botón de compartir y elegir **Añadir a pantalla de inicio**.
3. Abrir DailySil desde el icono que aparece en la pantalla de inicio.

Conviene usar siempre la app instalada: así iOS no borra sus datos por falta de uso.

## Cómo funciona

- Es una **web estática** (HTML, CSS y JavaScript sin dependencias ni paso de compilación), instalable como aplicación (PWA).
- Los datos se guardan **solo en el dispositivo** (`localStorage`). No hay servidor, cuentas ni analítica, y la aplicación no hace peticiones a servicios de terceros.
- Funciona sin conexión y abre al instante desde la copia guardada en el móvil. Busca versiones nuevas por su cuenta, se actualiza sola y, tras actualizarse, muestra una ventana con las novedades (y todo el historial está en la pantalla «Novedades», dentro de «Más»). También se puede forzar arrastrando la pantalla hacia abajo: ver [docs/actualizaciones.md](docs/actualizaciones.md).
- Cada pantalla tiene un botón «?» con su explicación, y las acciones dan respuesta visual con animaciones suaves: ver [docs/diseno.md](docs/diseno.md).

Seguridad: la app solo carga código propio (política de seguridad de contenido), valida y depura todo dato que lee y no envía nada a ningún sitio. Detalles y límites conocidos en [docs/seguridad.md](docs/seguridad.md).

Limitaciones conocidas: una web instalada en iPhone no puede bloquear el uso del móvil ni lanzar avisos a hora fija de forma fiable, y no es posible impedir que se cambie la hora del dispositivo.

## Desarrollo local

Requisitos: Python 3 (solo para servir los archivos).

```powershell
python -m http.server 8766 --directory app
```

Abrir <http://localhost:8766>. Para regenerar los iconos: `python scripts/generar_iconos.py`; para las pantallas de arranque de iPhone (`app/inicio/`): `python scripts/generar_inicio.py`.

## Estructura

```
app/                 La aplicación (es lo que se publica)
docs/                Documentación de diseño, datos, seguridad, actualizaciones, pantalla Hoy, historial, días libres, estadísticas y copia
scripts/             Utilidades (generación de iconos y de las pantallas de arranque de iPhone)
.github/workflows/   Publicación automática en GitHub Pages
ESPECIFICACION.md    Qué hace la app y decisiones tomadas
NOTAS.md             Estado del trabajo y tareas pendientes
CHANGELOG.md         Historial de versiones
```

## Publicación

Cada cambio que llega a la rama `main` y toca `app/` se publica automáticamente en GitHub Pages mediante el workflow [pages.yml](.github/workflows/pages.yml). Cada versión nueva sube `CACHE` en `app/sw.js` y `APP_VERSION` en `app/app.js`, y añade su entrada al [CHANGELOG](CHANGELOG.md).

## Hoja de ruta

1. Esqueleto instalable (versión 0.1.0). Hecho.
2. Crear y editar tareas, y aviso de novedades al actualizar (versión 0.2.0). Hecho.
3. Pantalla «Hoy» con la cadena de tareas (versión 0.3.0). Hecho.
4. Cierre de día e historial (versión 0.4.0). Hecho.
5. Días libres y vacaciones (versión 0.5.0, con dos tipos desde la 0.6.0). Hecho.
6. Reordenar la rutina (versión 0.3.1, adelantada). Hecho.
7. Calendario, racha y estadísticas (versiones 0.4.1 y 0.7.0). Hecho: calendario del mes, racha actual y mejor, cumplimiento por año y mes, y tareas que más se fallan.
8. Copia de seguridad (versión 0.8.0). Hecho.
9. Pulido (versión 0.9.0). Hecho: icono definitivo, botón «Más» en la barra y revisión de textos.

## Licencia

[MIT](LICENSE).

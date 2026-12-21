<div align="center">

<img src="app/icons/icon-192.png" width="96" alt="Icono de DailySil">

# DailySil

**Rutinas diarias en cadena para crear hábito: no se pasa a la siguiente tarea sin completar la anterior.**

[![Publicación](https://github.com/Azucarete/dailysil/actions/workflows/pages.yml/badge.svg)](https://github.com/Azucarete/dailysil/actions/workflows/pages.yml)
[![Web](https://img.shields.io/badge/web-azucarete.github.io%2Fdailysil-1f2025?logo=githubpages&logoColor=white)](https://azucarete.github.io/dailysil/)
[![PWA](https://img.shields.io/badge/PWA-iPhone-d63a2c)](#instalar-en-el-móvil)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-1f8a4c)](LICENSE)
[![Versión](https://img.shields.io/github/v/release/Azucarete/dailysil?color=2a6fdb)](https://github.com/Azucarete/dailysil/releases)

[**Abrir la app**](https://azucarete.github.io/dailysil/)

</div>

---

## Qué es

Una app web instalable (PWA) de rutinas diarias para el móvil, sin tiendas de aplicaciones, sin cuentas y **sin conexión**. Muestra las tareas del día **una a una**, en cadena, por franjas (mañana, tarde y noche). Guarda el historial para ver, a final de año, qué se ha cumplido y qué no. Es un proyecto personal.

**Estado:** en desarrollo. La versión actual (0.12.5) tiene todo lo imprescindible; la **1.0.0** está prevista para enero de 2027, cuando empiece el uso real.

## Capturas

<p align="center"><img src="assets/screenshots/capturas-v1.png" width="900" alt="Capturas de la app: Hoy, Rutina, Historial, Estadísticas, Más y el modo oscuro"></p>

<sub>Capturas con datos de ejemplo inventados. Se rehacen con `scripts/hacer_capturas.mjs`.</sub>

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

## Instalar en el móvil

<img src="assets/qr-app.png" width="140" align="right" alt="Código QR de la app">

Abre la app con el enlace o escaneando el QR y añádela a la pantalla de inicio:

1. Abrir <https://azucarete.github.io/dailysil/> en **Safari**.
2. Pulsar el botón de compartir y elegir **Añadir a pantalla de inicio**.
3. Abrir DailySil desde el icono que aparece en la pantalla de inicio.

Conviene usar siempre la app instalada: así iOS no borra sus datos por falta de uso. Antes de reinstalarla, guarda una copia en **Más**, Copia de seguridad.

<br clear="right">

## Cómo funciona

```mermaid
flowchart LR
    U["Tú<br/>en el iPhone"] --> A["App instalada<br/>(PWA)"]
    A --> D[("localStorage<br/>solo en tu móvil")]
    A -. "Más, Copia de seguridad" .-> F["Archivo de copia"]
    R["Repositorio<br/>carpeta app/"] --> G["GitHub Actions"]
    G --> P["GitHub Pages"]
    P -. "versión nueva" .-> A
```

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

Abrir <http://localhost:8766>. Para regenerar los iconos: `python scripts/generar_iconos.py`; para las pantallas de arranque de iPhone (`app/inicio/`): `python scripts/generar_inicio.py`; para las capturas de este README (con el servidor en marcha, Node 22 y Chrome): `node scripts/hacer_capturas.mjs 2` (el número es la versión del nombre del archivo).

## Estructura

```
app/                 La aplicación (es lo que se publica)
docs/                Documentación de diseño, datos, seguridad, actualizaciones, pantalla Hoy, historial, días libres, estadísticas y copia
scripts/             Utilidades (iconos, pantallas de arranque de iPhone y capturas de este README)
assets/              Capturas y QR de este README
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
10. Mejoras de uso (versiones 0.10 a 0.12). Hecho: aviso de copia, resumen semanal, pausar tareas, motivos de fallo, estadísticas rediseñadas, modo oscuro, animación de inicio y apertura instantánea.
11. **Versión 1.0.0** (enero de 2027): al empezar el uso real, tras borrar el historial de prueba.

## Licencia

Código bajo licencia [MIT](LICENSE). Proyecto personal.

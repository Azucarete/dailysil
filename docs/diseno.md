# Diseño

Referencia: `E:\Documentos\013 CLAUDE\DESIGNS MD\refero-styles\bevel-c0717d1a.md` (Bevel, app de salud). Leer ese archivo para los valores completos de formas y sombras.

## Idea
Diario blanco y limpio, mucho aire, texto grande y oscuro, superficies azul pálido y los colores solo en pequeños indicadores (anillos de progreso, estados). Nada de adornos.

## Colores principales
| Nombre | Valor | Uso |
|--------|-------|-----|
| Papel | `#ffffff` | Fondo |
| Tinta | `#222326` | Titulares y texto principal |
| Carbón | `#1f2025` | Botones rellenos y bloques oscuros |
| Tarjeta nube | `#ebf0f8` | Superficies de tarjetas |
| Gris cuerpo | `#747679` | Texto secundario (comprobar contraste: si no llega a 4,5:1, oscurecer) |
| Verde | `#31ce01` | Completado |
| Azul métrica | `#415eee` | Progreso |
| Coral | `#ffab94` | Aviso suave |
Rojo para días fallados y tareas importantes pendientes: por definir, debe contrastar bien con blanco.

## Tipografía
Fuente del sistema (`-apple-system`, SF Pro en el iPhone). Titulares en peso 600 con interletrado ligeramente negativo; cuerpo en 400; botones en 500.

## Reglas
- Sin emojis. Iconos SVG propios, trazo uniforme, `currentColor`.
- Botones y objetivos táctiles de al menos 48 px.
- Una sola cosa principal por pantalla: en "Hoy", la tarea actual.
- Las tareas importantes se distinguen sin depender solo del color (etiqueta de texto o forma).
- Tema claro primero; oscuro más adelante.

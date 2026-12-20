"""Genera los iconos PNG de DailySil (solo usa la biblioteca estándar de Python).

Dibuja la cadena de tareas sobre un cuadrado oscuro: tres puntos unidos en vertical. El de arriba está hecho
(círculo blanco con una marca), el del medio es el que toca (aro blanco) y el de abajo sigue bloqueado: su aro y la
unión que llega hasta él comparten la misma opacidad.
Uso:  python scripts/generar_iconos.py
Escribe en app/icons/: icon-192.png, icon-512.png, icon-maskable-512.png y apple-touch-icon.png.
Con un argumento, escribe solo una vista previa:  python scripts/generar_iconos.py vista.png
"""
import math
import struct
import sys
import zlib
from pathlib import Path

FONDO = (0x1F, 0x20, 0x25)   # Carbón (ver docs/diseno.md)
BLANCO = (0xFF, 0xFF, 0xFF)
SUBMUESTRAS = 3              # suavizado de bordes (3x3 puntos por píxel)

# Todo en un lienzo de 100x100. Tres nodos en vertical, separados 28 unidades, de radio 11.
CX = 50
NODOS = [22, 50, 78]
RADIO = 11
GROSOR = 3.6                 # el mismo grosor para aros, uniones y marca
TENUE = 0.38                 # opacidad de lo que aún está bloqueado
# Marca de verificación dentro del primer nodo.
MARCA = [(CX - 5.2, NODOS[0] + 0.6), (CX - 1.4, NODOS[0] + 4.4), (CX + 5.6, NODOS[0] - 3.6)]


def segmento(px, py, a, b):
    ax, ay = a
    bx, by = b
    dx, dy = bx - ax, by - ay
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def mezcla(base, color, alfa):
    return tuple(base[i] * (1 - alfa) + color[i] * alfa for i in range(3))


def color_en(x, y):
    """Color del icono en un punto del lienzo (0..100). Se pinta por capas, de abajo arriba."""
    c = FONDO
    if x < 20 or x > 80:
        return c  # zona sin nada: camino rápido
    # Lo bloqueado (la unión con el último nodo y su aro) es UNA sola capa con una sola opacidad:
    # si se pintaran por separado, se sumarían donde se tocan y se verían a distinta intensidad.
    union_tenue = segmento(x, y, (CX, NODOS[1] + RADIO), (CX, NODOS[2] - RADIO)) <= GROSOR / 2
    aro_tenue = abs(math.hypot(x - CX, y - NODOS[2]) - (RADIO - GROSOR / 2)) <= GROSOR / 2
    if union_tenue or aro_tenue:
        c = mezcla(c, BLANCO, TENUE)
    # Lo ya recorrido (la unión entre el primer y el segundo nodo) y el nodo actual (aro), en blanco pleno.
    union_viva = segmento(x, y, (CX, NODOS[0] + RADIO), (CX, NODOS[1] - RADIO)) <= GROSOR / 2
    aro_actual = abs(math.hypot(x - CX, y - NODOS[1]) - (RADIO - GROSOR / 2)) <= GROSOR / 2
    if union_viva or aro_actual:
        c = BLANCO
    # Nodo de arriba (hecho): disco blanco con la marca en el color del fondo.
    if math.hypot(x - CX, y - NODOS[0]) <= RADIO:
        c = BLANCO
        if min(segmento(x, y, MARCA[i], MARCA[i + 1]) for i in range(2)) <= GROSOR / 2:
            c = FONDO
    return c


def dibujar(tamano, escala):
    """escala: 1.0 ocupa todo el lienzo; menos deja margen (icono 'maskable')."""
    filas = []
    for j in range(tamano):
        fila = bytearray([0])  # filtro PNG: ninguno
        for i in range(tamano):
            r = g = b = 0.0
            for sj in range(SUBMUESTRAS):
                for si in range(SUBMUESTRAS):
                    x = (i + (si + 0.5) / SUBMUESTRAS) / tamano * 100
                    y = (j + (sj + 0.5) / SUBMUESTRAS) / tamano * 100
                    # Escala el dibujo alrededor del centro.
                    c = color_en((x - 50) / escala + 50, (y - 50) / escala + 50)
                    r += c[0]; g += c[1]; b += c[2]
            n = SUBMUESTRAS * SUBMUESTRAS
            fila += bytes((round(r / n), round(g / n), round(b / n)))
        filas.append(bytes(fila))
    return b"".join(filas)


def escribir_png(ruta, tamano, escala):
    def trozo(tipo, datos):
        cuerpo = tipo + datos
        return struct.pack(">I", len(datos)) + cuerpo + struct.pack(">I", zlib.crc32(cuerpo) & 0xFFFFFFFF)

    cabecera = struct.pack(">IIBBBBB", tamano, tamano, 8, 2, 0, 0, 0)  # 8 bits, RGB
    datos = zlib.compress(dibujar(tamano, escala), 9)
    Path(ruta).write_bytes(b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", cabecera) + trozo(b"IDAT", datos) + trozo(b"IEND", b""))


if __name__ == "__main__":
    if len(sys.argv) > 1:
        escribir_png(sys.argv[1], 256, 1.0)
        print("Vista previa en", sys.argv[1])
        sys.exit()
    carpeta = Path(__file__).resolve().parent.parent / "app" / "icons"
    carpeta.mkdir(parents=True, exist_ok=True)
    escribir_png(carpeta / "icon-192.png", 192, 1.0)
    escribir_png(carpeta / "icon-512.png", 512, 1.0)
    escribir_png(carpeta / "icon-maskable-512.png", 512, 0.78)  # zona segura: el dibujo cabe en el 80 % central
    escribir_png(carpeta / "apple-touch-icon.png", 180, 1.0)
    print("Iconos generados en", carpeta)

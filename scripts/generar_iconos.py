"""Genera los iconos PNG de DailySil (solo usa la biblioteca estándar de Python).

Dibuja un cuadrado oscuro con una marca de verificación blanca de extremos redondeados.
Uso:  python scripts/generar_iconos.py
Escribe en app/icons/: icon-192.png, icon-512.png, icon-maskable-512.png y apple-touch-icon.png.
"""
import math
import struct
import zlib
from pathlib import Path

FONDO = (0x1F, 0x20, 0x25)   # Carbón (ver docs/diseno.md)
MARCA = (0xFF, 0xFF, 0xFF)
SUBMUESTRAS = 3              # suavizado de bordes (3x3 puntos por píxel)

# Marca de verificación en un lienzo de 100x100: tres puntos y un grosor.
PUNTOS = [(27, 52), (44, 69), (74, 33)]
GROSOR = 9


def distancia_segmento(px, py, a, b):
    ax, ay = a
    bx, by = b
    dx, dy = bx - ax, by - ay
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def cobertura(x, y):
    """Devuelve 0..1: cuánto de este punto (en coordenadas 0..100) cae dentro de la marca."""
    d = min(distancia_segmento(x, y, PUNTOS[i], PUNTOS[i + 1]) for i in range(len(PUNTOS) - 1))
    return 1.0 if d <= GROSOR / 2 else 0.0


def dibujar(tamano, escala_marca):
    """escala_marca: 1.0 ocupa el lienzo; 0.8 deja margen (icono 'maskable')."""
    filas = []
    for j in range(tamano):
        fila = bytearray([0])  # filtro PNG: ninguno
        for i in range(tamano):
            suma = 0.0
            for sj in range(SUBMUESTRAS):
                for si in range(SUBMUESTRAS):
                    x = (i + (si + 0.5) / SUBMUESTRAS) / tamano * 100
                    y = (j + (sj + 0.5) / SUBMUESTRAS) / tamano * 100
                    # Escala la marca alrededor del centro.
                    x = (x - 50) / escala_marca + 50
                    y = (y - 50) / escala_marca + 50
                    suma += cobertura(x, y)
            a = suma / (SUBMUESTRAS * SUBMUESTRAS)
            fila += bytes(round(FONDO[c] * (1 - a) + MARCA[c] * a) for c in range(3))
        filas.append(bytes(fila))
    return b"".join(filas)


def escribir_png(ruta, tamano, escala_marca):
    def trozo(tipo, datos):
        cuerpo = tipo + datos
        return struct.pack(">I", len(datos)) + cuerpo + struct.pack(">I", zlib.crc32(cuerpo) & 0xFFFFFFFF)

    cabecera = struct.pack(">IIBBBBB", tamano, tamano, 8, 2, 0, 0, 0)  # 8 bits, RGB
    datos = zlib.compress(dibujar(tamano, escala_marca), 9)
    ruta.write_bytes(b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", cabecera) + trozo(b"IDAT", datos) + trozo(b"IEND", b""))


if __name__ == "__main__":
    carpeta = Path(__file__).resolve().parent.parent / "app" / "icons"
    carpeta.mkdir(parents=True, exist_ok=True)
    escribir_png(carpeta / "icon-192.png", 192, 0.9)
    escribir_png(carpeta / "icon-512.png", 512, 0.9)
    escribir_png(carpeta / "icon-maskable-512.png", 512, 0.62)  # zona segura: 80 % central
    escribir_png(carpeta / "apple-touch-icon.png", 180, 0.9)
    print("Iconos generados en", carpeta)

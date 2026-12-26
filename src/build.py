#!/usr/bin/env python3
"""Compila el proyecto: inserta sitio.css y runtime.js en las dos plantillas HTML.

    python3 src/build.py            # genera index.html y portfolio_arquitectura.html
    python3 src/build.py --check    # no escribe nada; falla si los HTML compilados no coinciden con src/

Funciona desde cualquier carpeta (las rutas son relativas a este archivo).
Los HTML compilados NO se editan a mano: se editan los archivos de src/ y se vuelve a compilar.
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SRC = RAIZ / 'src'
SALIDAS = (('editor.src.html', 'index.html'), ('publico.src.html', 'portfolio_arquitectura.html'))
MARCAS = ('@@CSS@@', '@@RUNTIME@@')
# Dirección pública donde se aloja el proyecto (GitHub Pages u otro). Se usa en las etiquetas para compartir (og:image, og:url).
# Si cambias de dominio, cámbiala aquí, vuelve a compilar y sube los dos HTML.
URL_SITIO = 'https://lhamat123.github.io/portafolio/'


def leer(p):
    return Path(p).read_text(encoding='utf-8')


def validar(css, rt):
    """Errores que romperían la página al incrustar los archivos dentro de <style>/<script>."""
    err = []
    if re.search(r'</script', rt, re.I):
        err.append('runtime.js contiene «</script»: cerraría el <script> donde se incrusta (escríbelo como "<\\/script" o "</scr"+"ipt").')
    if re.search(r'</style', css, re.I):
        err.append('sitio.css contiene «</style»: cerraría el <style> donde se incrusta.')
    for m in MARCAS:
        if m in css or m in rt:
            err.append(f'La marca {m} aparece dentro de css/runtime y se sustituiría por error.')
    return err


def sintaxis_js(ruta):
    """Si hay Node instalado, comprueba que runtime.js no tenga errores de sintaxis."""
    node = shutil.which('node')
    if not node:
        print('  (aviso) node no está instalado: se omite la comprobación de sintaxis de runtime.js')
        return True
    r = subprocess.run([node, '--check', str(ruta)], capture_output=True, text=True)
    if r.returncode:
        print(r.stderr.strip())
    return r.returncode == 0


def compilar():
    css, rt = leer(SRC / 'sitio.css'), leer(SRC / 'runtime.js')
    resultado = {}
    for src, out in SALIDAS:
        plantilla = leer(SRC / src)
        for m in MARCAS:
            if m not in plantilla:
                print(f'  (aviso) {src} no contiene {m}')
        resultado[out] = plantilla.replace('@@CSS@@', css).replace('@@RUNTIME@@', rt).replace('@@URL@@', URL_SITIO)
    return css, rt, resultado


def main():
    modo_check = '--check' in sys.argv[1:]
    css, rt, resultado = compilar()
    problemas = validar(css, rt)
    if not sintaxis_js(SRC / 'runtime.js'):
        problemas.append('runtime.js tiene errores de sintaxis.')
    for out, contenido in resultado.items():
        if '@@' in contenido:
            problemas.append(f'{out} aún contiene marcas @@…@@ sin sustituir.')
    if problemas:
        print('ERRORES:')
        for p in problemas:
            print(' -', p)
        sys.exit(1)

    if modo_check:
        desfasados = [o for o, c in resultado.items() if not (RAIZ / o).exists() or leer(RAIZ / o) != c]
        if desfasados:
            print('DESFASADOS (vuelve a ejecutar «python3 src/build.py»):', ', '.join(desfasados))
            sys.exit(1)
        print('OK: los HTML compilados coinciden con src/')
        return

    for out, contenido in resultado.items():
        (RAIZ / out).write_text(contenido, encoding='utf-8')
        print(f'{out}: {len(contenido):,} caracteres')


if __name__ == '__main__':
    main()

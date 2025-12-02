#!/usr/bin/env python3
"""
Script para poblar datos de biblioteca — adapta a los cambios del backend (rutas /biblioteca, /libros, /prestamos)
Requiere: pip3 install aiohttp
Ejecutar: python3 poblar_biblioteca_v2.py
"""

import asyncio
import aiohttp
import random
from datetime import datetime, timedelta

# CONFIGURACIÓN (ajusta la IP/puerto si hace falta)
API_BASE = "http://192.168.1.45:3001/api/dsm44/biblioteca"  # endpoint base actualizado (singular)
TOTAL_BIBLIOTECAS = 10 # reducir para pruebas
MIN_LIBROS_POR_BIB = 5
MAX_LIBROS_POR_BIB = 10
MIN_PRESTAMOS_POR_LIBRO = 2
MAX_PRESTAMOS_POR_LIBRO = 1
RETRIES = 2
DELAY_RETRY = 1

# DATOS DE PRUEBA
CATEGORIAS = ["FANTASIA", "ACCION", "CLASICO"]
ESTATUS = ["ACTIVO", "DEVUELTO", "VENCIDO"]

NOMBRES_LIB = [
    "El legado", "Sombras del tiempo", "Caminos cruzados", "Ecos del pasado"
]

AUTORES = ["Ana López", "Carlos Méndez", "María Pérez"]

NOMBRES_BIB = ["Central", "Del Pueblo", "Municipal"]

RESPONSABLES = ["Laura Gómez", "Mario Santos"]

def rnd_phone():
    return f"+598{random.randint(90000000, 99999999)}"

def rnd_date_within(days_back=3650):
    try:
        d = datetime.now() - timedelta(days=random.randint(0, days_back))
        if not isinstance(d, datetime) or d.year < 1900:
            d = datetime(2000, 1, 1) + timedelta(days=random.randint(0, 5000))
        return d.date().isoformat()
    except Exception as e:
        print(f"⚠️ Error generando fecha: {e}")
        return "2000-01-01"

def make_fecha_prestamo_y_limite():
    try:
        inicio = datetime.now() - timedelta(days=random.randint(0, 400))
        if not isinstance(inicio, datetime) or inicio.year < 1900:
            inicio = datetime(2020, 1, 1) + timedelta(days=random.randint(0, 1000))

        fecha_prestamo = inicio.date()
        fecha_limite = (inicio + timedelta(days=14)).date()

        if fecha_prestamo.year < 1900 or fecha_limite.year < 1900:
            fecha_prestamo = datetime(2023, 1, 1).date()
            fecha_limite = datetime(2023, 1, 15).date()

        if random.random() < 0.5:
            dev_offset = random.randint(0, 21)
            fecha_devolucion = (inicio + timedelta(days=dev_offset)).date()
            if fecha_devolucion.year < 1900:
                fecha_devolucion = datetime(2023, 1, 10).date()
            est = "DEVUELTO"
            fecha_dev_str = fecha_devolucion.isoformat()
        else:
            fecha_dev_str = None
            est = "VENCIDO" if datetime.now().date() > fecha_limite else "ACTIVO"

        return fecha_prestamo.isoformat(), fecha_limite.isoformat(), fecha_dev_str, est
    except Exception as e:
        print(f"⚠️ Error en fechas: {e}")
        return "2023-01-01", "2023-01-15", None, "DEVUELTO"

async def safe_post(session, url, json_body, retries=RETRIES):
    attempt = 0
    while attempt < retries:
        try:
            print(f"📤 POST {url} (intento {attempt+1})")
            async with session.post(url, json=json_body, timeout=aiohttp.ClientTimeout(total=30)) as resp:
                text = await resp.text()
                if 200 <= resp.status < 300:
                    try:
                        return await resp.json()
                    except Exception:
                        return text
                else:
                    print(f"❌ {url} status={resp.status} -> {text}")
                    if attempt == retries - 1:
                        return None
                    raise Exception(f"Status {resp.status}")
        except Exception as e:
            attempt += 1
            if attempt >= retries:
                print(f"❌ POST falló: {e}")
                return None
            print(f"🔁 Reintentando en {DELAY_RETRY}s...")
            await asyncio.sleep(DELAY_RETRY)

async def crear_biblioteca(session, idx):
    payload = {
        "nombre": f"Biblioteca {random.choice(NOMBRES_BIB)} #{idx}",
        "direccion": f"Calle {random.randint(1,500)} #{random.randint(1,200)}",
        "telefono": rnd_phone(),
        "responsable": random.choice(RESPONSABLES)
    }
    print(f"📚 Creando biblioteca #{idx}")
    result = await safe_post(session, API_BASE, payload)
    if result and ('id_biblioteca' in result or 'id' in result):
        # algunos backends devuelven id_biblioteca o id
        print(f"✅ Biblioteca creada: {result}")
        return result
    print("❌ Falló creación biblioteca")
    return None

async def crear_libro(session, id_biblioteca):
    payload = {
        "titulo": f"{random.choice(NOMBRES_LIB)} ({random.randint(1,999)})",
        "autor": random.choice(AUTORES),
        "fecha_publicacion": rnd_date_within(3650),
        "categoria": random.choice(CATEGORIAS),
        "disponibilidad": True,
        "id_biblioteca": id_biblioteca
    }
    url = f"{API_BASE}/libros"
    result = await safe_post(session, url, payload)
    if result and ('id_libro' in result or 'id' in result):
        print(f"  ✅ Libro creado: {result}")
        return result
    print("  ❌ Falló creación libro")
    return None

async def crear_prestamo(session, id_libro):
    usuario = f"{random.choice(['Juan','Ana','Luis'])} {random.choice(['González','Pérez','López'])}"
    fecha_p, fecha_lim, fecha_dev, est = make_fecha_prestamo_y_limite()
    payload = {
        "usuario": usuario,
        "fecha_prestamo": fecha_p,
        "fecha_limite": fecha_lim,
        "estatus": est,
        "id_libro": id_libro
    }
    if fecha_dev:
        payload["fecha_devolucion"] = fecha_dev
    url = f"{API_BASE}/prestamos"
    result = await safe_post(session, url, payload)
    if result and ('id_prestamo' in result or 'id' in result):
        return result
    return None

async def procesar_biblioteca(session, idx):
    biblioteca = await crear_biblioteca(session, idx)
    if not biblioteca:
        return {"biblioteca": None, "libros": 0, "prestamos": 0}

    # obtener id_biblioteca del resultado (soportar distintas claves)
    id_bib = biblioteca.get('id_biblioteca') or biblioteca.get('id')

    libros_creados = []
    n_libros = random.randint(MIN_LIBROS_POR_BIB, MAX_LIBROS_POR_BIB)
    for i in range(n_libros):
        libro = await crear_libro(session, id_bib)
        if libro:
            id_lib = libro.get('id_libro') or libro.get('id')
            libros_creados.append(id_lib)
    print(f"  ✅ {len(libros_creados)} libros creados en biblioteca {id_bib}")

    total_prestamos = 0
    for id_lib in libros_creados:
        n_p = random.randint(MIN_PRESTAMOS_POR_LIBRO, MAX_PRESTAMOS_POR_LIBRO)
        for _ in range(n_p):
            prest = await crear_prestamo(session, id_lib)
            if prest:
                total_prestamos += 1

    print(f"  ✅ {total_prestamos} préstamos creados para biblioteca {id_bib}")
    return {"biblioteca": id_bib, "libros": len(libros_creados), "prestamos": total_prestamos}

async def main():
    print("🚀 Poblando datos (v2) ...")
    print(f"API: {API_BASE}")
    try:
        async with aiohttp.ClientSession() as session:
            # probar conexión
            try:
                async with session.get(API_BASE, timeout=10) as resp:
                    print(f"🔍 Conexión API status: {resp.status}")
            except Exception as e:
                print(f"❌ No se pudo conectar: {e}")
                return

            results = []
            for i in range(1, TOTAL_BIBLIOTECAS + 1):
                print("\n" + "="*40)
                print(f"Procesando biblioteca {i}/{TOTAL_BIBLIOTECAS}")
                print("="*40)
                res = await procesar_biblioteca(session, i)
                results.append(res)
                await asyncio.sleep(0.5)

        total_b = sum(1 for r in results if r["biblioteca"])
        total_l = sum(r["libros"] for r in results)
        total_p = sum(r["prestamos"] for r in results)

        print("\n" + "="*40)
        print("📊 RESUMEN FINAL")
        print(f"📚 Bibliotecas creadas: {total_b}")
        print(f"📖 Libros creados: {total_l}")
        print(f"🔄 Préstamos creados: {total_p}")
        print("="*40)
    except Exception as e:
        print(f"❌ Error: {e}")

def verificar_configuracion():
    print(f"""
🔍 CONFIG:
- API: {API_BASE}
- Bibliotecas: {TOTAL_BIBLIOTECAS}
- Libros por bib: {MIN_LIBROS_POR_BIB}-{MAX_LIBROS_POR_BIB}
- Préstamos por libro: {MIN_PRESTAMOS_POR_LIBRO}-{MAX_PRESTAMOS_POR_LIBRO}

Asegúrate que tu API esté corriendo y las rutas sean:
POST {API_BASE}               -> crear biblioteca
POST {API_BASE}/libros       -> crear libro
POST {API_BASE}/prestamos    -> crear préstamo

Presiona Enter para continuar...
""")

if __name__ == "__main__":
    verificar_configuracion()
    input()
    asyncio.run(main())
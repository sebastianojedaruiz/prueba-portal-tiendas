# Portal de tiendas · La Poción

MVP del portal público "Dónde comprar": una clienta filtra por ciudad, ve las tiendas en un mapa y en una lista, y abre la navegación hasta la tienda. Prueba técnica para Analista de Desarrollo e IA.

## Vista previa

![Aplicación](datos/Imagen.png)

## Cómo correrlo desde cero

No necesita instalación ni dependencias. **Sí necesita internet**, porque Leaflet y los mapas se cargan de internet.

```bash
git clone [URL del repositorio]
cd prueba-portal-tiendas
python -m http.server 8000     # y abre http://localhost:8000
```

**Probarlo en el celular:** en el computador, abre las herramientas de desarrollo y activa el modo móvil (ancho de 360 px), o entra desde el celular a `http://[IP del computador]:8000` en la misma red.

## Qué hace

- **Filtro por ciudad:** solo ofrece ciudades con tiendas activas.
- **Mapa y lista sincronizados:** al tocar una tarjeta se centra el mapa; al tocar un marcador se resalta la tarjeta.
- **"Cómo llegar":** abre Google Maps con la ruta hasta la tienda. Sin clave de API.
- **Móvil:** el mapa y la lista van en pestañas.
- **Ubicación aproximada:** T007 no trae coordenadas; se marca en el mapa y en la tarjeta, y su ruta se calcula por dirección.

## Estructura

```
index.html          Página
css/style.css       Estilos con la paleta de marca
js/app.js           Mapa, filtro, tarjetas, "Cómo llegar"
datos/tiendas.xlsx  Original (hoja tiendas) y limpieza (hoja tiendas_corregido)
datos/tiendas.js    Tiendas activas, tomadas de tiendas_corregido
marca/colores.md    Paleta de marca
DECISIONES.md       Decisiones, datos y escala
PROMPTS.md          Prompts principales con IA
CLAUDE.md           Reglas que se le dan a la IA
```

## Dependencias externas

| Qué | Versión | Origen | Costo |
|---|---|---|---|
| Leaflet | 1.9.4 | unpkg (CDN) | Gratis |
| Mapas de OpenStreetMap | | servidor público | Gratis |

No hay claves, registros ni tarjeta de crédito.

## Cómo cumple las reglas de la prueba

| Regla | Estado |
|---|---|
| Paleta de marca | Rosa `#E50076` en botones y acentos, púrpura `#5C0F8B` en la franja del encabezado, teal `#1DCAD3` en datos de apoyo y gris carbón `#54565A` en texto. **Pendiente:** el fondo del cuerpo usa `#f5f5f7` y no blanco, y la tipografía no incluye `'TTZ'` al inicio de la lista. |
| Datos como vienen | Original conservado en la hoja `tiendas`; correcciones documentadas en [DECISIONES.md](DECISIONES.md). |
| Sin servicios de pago | Cumple: Leaflet, OpenStreetMap y enlace de Google Maps, todo sin cuenta. |
| Seguridad | Ver la lista de abajo. |
| Stack libre | HTML, CSS y JavaScript; integración a Django explicada abajo. |
| Usa IA | [PROMPTS.md](PROMPTS.md) y [CLAUDE.md](CLAUDE.md). |

### Seguridad

Hecho:

- [x] Todo texto del Excel pasa por `esc()` antes de usarse en `innerHTML`.
- [x] El dato `<script>alert('hola')</script>` que traía T010 se retiró de la limpieza, y `esc()` lo neutralizaría aunque volviera.
- [x] Enlaces externos con `rel="noopener noreferrer"`.
- [x] Sin claves ni datos personales en el repositorio; `.gitignore` excluye `.env`.
- [x] Solo lectura: sin formularios, subidas ni base de datos.

Pendiente:

- [ ] Leaflet se carga de unpkg sin verificación de integridad (SRI). Mejor: copiarlo al repositorio.
- [ ] Sin cabecera `Content-Security-Policy`.
- [ ] `datos/tiendas.xlsx` queda accesible como descarga si se publica la carpeta tal cual.

## Cómo se integraría a la intranet Django

1. **App `tiendas`** dentro de la intranet, con modelo `Tienda` en PostgreSQL: código, nombre, país, ciudad, dirección, latitud, longitud, teléfono, horario, estado, observaciones y `coords_aprox`.
2. **Comando `importar_tiendas`:** lee el Excel con `openpyxl` y aplica las reglas de [DECISIONES.md](DECISIONES.md) en Python (unificar ciudad y teléfono, quitar duplicados, saltar cerradas), y reporta las filas rechazadas. Reemplaza el paso manual de hoy.
3. **Vista pública:** la intranet probablemente protege todo con inicio de sesión; esta ruta (`/tiendas/`) se exime explícitamente, y el resto sigue protegido.
4. **Plantilla y estáticos:** `index.html` pasa a plantilla, y `css/` y `js/` a `static/`. Las tiendas se entregan con `json_script` y los textos se escapan con el autoescape de Django. Leaflet se copia a `static/` para no depender del CDN.
5. **Mantenimiento:** el admin de Django reemplaza la edición del Excel.
6. **Seguridad en producción:** CSP, HTTPS, `DEBUG=False` y `ALLOWED_HOSTS` definidos.

## Límites conocidos

- `datos/tiendas.js` se generó a mano desde el Excel; no hay script que lo regenere.
- Las coordenadas de T007 son una estimación, no un geocodificado verificado.
- Sin pruebas automáticas.
- Requiere internet para el mapa.
- Pendientes de marca y seguridad: ver las tablas de arriba.

## Uso de IA

El código lo generó Claude (Claude Code) bajo mis instrucciones. Las decisiones y la limpieza de los datos con Power Query fueron mías. Los prompts están en [PROMPTS.md](PROMPTS.md) y las reglas en [CLAUDE.md](CLAUDE.md).

## Notas de datos

Ver [`DECISIONES.md`](DECISIONES.md) para el detalle de imperfecciones encontradas en el Excel y las decisiones tomadas.

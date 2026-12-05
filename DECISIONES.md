# Decisiones

## Qué decidí y por qué

- **HTML, CSS y JavaScript sin servidor.** Son 9 tiendas activas; una base de datos o un backend sería sobreingeniería. Se abre con doble clic y se revisa rápido. La integración a Django está en el [README](README.md#cómo-se-integraría-a-la-intranet-django).
- **Mapa con Leaflet y OpenStreetMap.** Gratuito, sin tarjeta ni clave de API.
- **Datos como `datos/tiendas.js`, no JSON con `fetch`.** Con `file://` el navegador bloquea `fetch` por CORS; así corre sin servidor.
- **"Cómo llegar" con el enlace de Google Maps (`/maps/dir/?api=1`).** No necesita clave ni cuenta, y en el celular abre la app de navegación.
- **Primero el celular:** en pantallas angostas el mapa y la lista van en pestañas, para que el mapa no ocupe toda la pantalla.
- **Filtro solo por ciudad**, armado desde los datos: nunca ofrece una ciudad sin tiendas para mostrar.
- **Seguridad pensada para un sitio público.** Todo texto del Excel pasa por `esc()` antes de entrar a `innerHTML`, y los enlaces externos llevan `rel="noopener noreferrer"`.

## Qué dejé por fuera y por qué

- **Geolocalización y orden por cercanía:** requiere HTTPS y permisos, y no se pedía.
- **Búsqueda por texto, fotos y backend:** con 9 tiendas no aportan; el Excel no trae fotos.
- **Tiendas cerradas:** no se muestran. En un portal de "dónde comprar" solo confunden.
- **Pruebas automáticas, CSP y verificación de integridad (SRI) de Leaflet:** pendientes. Detalle en el README.

## Qué hice con los datos que venían mal

Limpié con Power Query en la hoja `tiendas_corregido`; la hoja `tiendas` conserva el original.

| Problema | Decisión |
|---|---|
| **T011** duplicaba a T001 (mismo local y coordenadas, nombre en mayúsculas, dirección escrita distinto) | Eliminada; queda T001 |
| **T010** traía `<script>alert('hola')</script>` en observaciones | Se quitó del dato. Además `esc()` lo neutralizaría aunque volviera a llegar |
| **T003** con ciudad "Santiago de Cali" y **T005** con "Bogota" sin tilde | Unificadas a "Cali" y "Bogotá"; si no, el filtro mostraría ciudades repetidas |
| Teléfonos en 5 formatos (`(602) 5550102`, `3105550103`, `+57 601 5550105`...) | Unificados a "602 555 0102" |
| **T007** sin latitud ni longitud | Coordenadas aproximadas del barrio Laureles, marcadas en mapa y tarjeta. La ruta usa la dirección, no esas coordenadas. **Las coordenadas son una estimación mía, no un geocodificado verificado** |
| **T009 y T012** con estado `Cerrada` | Excluidas del portal, del mapa y del filtro |
| `observaciones` vacía | La tarjeta no muestra el campo |

Limitación: `tiendas.js` Le pedi a la IA que lo transcribíera desde la hoja corregida; no hay script que lo regenere. Si el Excel cambia, hay que repetir el paso.

## Qué cambiaría con 2.000 tiendas en cuatro países

1. **Base de datos en vez de Excel:** modelo `Tienda` en PostgreSQL con importador validado; el admin de Django mantiene el contenido.
2. **País primero, luego ciudad,** con formatos de teléfono y dirección por país.
3. **Filtrar y paginar en el servidor,** con índices en país y ciudad.
4. **Cercanía real:** distancia con PostGIS y "cerca de mí" opcional.
5. **Mapa con agrupación de marcadores** (clustering); con 2.000 puntos sueltos no se lee.
6. **Tiles de un proveedor con contrato:** el servidor público de OpenStreetMap no está pensado para tráfico alto.
7. **Reglas de limpieza en el importador,** con reporte de filas rechazadas, para no depender de limpieza manual.

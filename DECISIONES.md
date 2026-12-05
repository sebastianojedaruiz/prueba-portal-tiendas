# DECISIONES.md

## Qué decidí y por qué

**Stack: HTML + CSS + JavaScript + Leaflet.js**  
Para 11 tiendas estáticas no hay necesidad de servidor ni base de datos. Un archivo `index.html` que se abre directo en el navegador es lo más simple de correr, revisar y entregar. Leaflet con tiles de OpenStreetMap es gratuito, no requiere tarjeta y tiene licencia compatible con uso comercial.

**Datos en un archivo `.js` en lugar de `.json` vía fetch**  
Cargar JSON con `fetch` falla cuando el archivo se abre desde el sistema de archivos (`file://`) por restricciones CORS del navegador. Exportar los datos como `const TIENDAS = [...]` evita esa fricción y permite correr el portal sin servidor local.

**Filtro solo por ciudad**  
El enunciado pide filtro por ciudad. No agregué búsqueda por barrio ni geolocalización porque no estaban en los requerimientos y añadirlas sin revisar la UX real habría sido sobre-ingeniería a ciegas.

**Tiendas cerradas: excluidas completamente**  
T009 (Barranquilla) y T012 (Pereira) tienen estado `Cerrada`. No aparecen en la lista, en el filtro de ciudades ni en el mapa. Mostrarlas como "cerradas" solo genera confusión en un portal público cuyo propósito es indicar dónde comprar.

---

## Qué dejé por fuera

- **Geolocalización del usuario**: calcular distancia y ordenar resultados por cercanía sería el siguiente paso natural. Se omitió porque requiere HTTPS en producción y el enunciado no lo pedía.
- **Fotos de tienda**: el Excel no las trae; no tiene sentido inventarlas.
- **Búsqueda por texto libre**: con 11 tiendas el filtro por ciudad es suficiente.
- **Backend / API**: innecesario en este MVP. Ver sección de escala.

---

## Qué hice con los datos que venían mal

| Problema | Decisión |
|---|---|
| **Caracteres especiales** en la hoja original (`tiendas`): PowerShell y el driver xlsx mostraban `S?b`, `Bogot?` | Usé la hoja **`tiendas_corregido`** que ya incluía los datos limpios exportados con Power Query. Los caracteres están en Unicode correcto. |
| **T007 sin coordenadas** (`latitud: null`, `longitud: null`) | Asigné coordenadas aproximadas del barrio Laureles en Medellín (`6.2487, -75.5939`) y las marqué con `coordsAprox: true`. El marcador en el mapa muestra un color distinto (teal) y el popup advierte que la ubicación es aproximada. El botón "Cómo llegar" usa la dirección textual en lugar de las coordenadas para que la ruta sea correcta. |
| **T009 y T012 con estado `Cerrada`** | Excluidas del portal (ver arriba). |
| **ID T011 faltante** (el dataset va T010 → T012) | Se asume que el registro no existe o fue eliminado antes de la exportación. Se ignora sin acción. |
| **Campo `observaciones` nulo** en varias tiendas | Se omite en la tarjeta cuando es nulo. No se muestra celda vacía. |

---

## Qué cambiaría con 2.000 tiendas en cuatro países

1. **Backend Django**: modelo `Tienda` con `PointField` (PostGIS), API REST con Django REST Framework. El portal consume el endpoint `/api/tiendas/?ciudad=Bogotá&pais=CO`.
2. **Búsqueda espacial**: filtrar por radio (`ST_DWithin`) para "tiendas cerca de mí".
3. **Paginación + clustering**: el mapa agrupa marcadores por zona (Leaflet.markercluster) y la lista pagina de 20 en 20.
4. **Caché**: Redis o `django-cachalot` para las queries más frecuentes.
5. **Administración de datos**: Django Admin o un import command que lea el Excel y actualice la tabla sin intervención de desarrollo.
6. **CDN de tiles**: posiblemente Mapbox o Stadia Maps para mayor rendimiento visual con alto tráfico.

---

## Integración con la intranet Django

El portal puede vivir como una **app Django independiente** (`portal_tiendas`) dentro del mismo proyecto:

```
intranet/
  portal_tiendas/
    models.py      # Modelo Tienda
    views.py       # Vista pública (sin login requerido)
    urls.py        # /tiendas/
    templates/
    static/
```

La vista pública no pasa por el middleware de autenticación de la intranet. Las vistas del admin sí. Los datos se gestionan desde el mismo Django Admin que el resto de los módulos.

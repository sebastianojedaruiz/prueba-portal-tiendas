# Portal de Tiendas – La Poción

MVP del portal público de tiendas: mapa interactivo + lista filtrable por ciudad.

## Cómo correrlo

No necesita servidor ni instalación de dependencias.

**Opción A — abrir directo (más simple)**

```bash
# Doble clic en index.html
# o desde terminal:
start index.html          # Windows
open index.html           # macOS
xdg-open index.html       # Linux
```

**Opción B — servidor local (recomendado para desarrollo)**

```bash
# Python 3
python -m http.server 8000
# luego abrir http://localhost:8000
```

```bash
# Node (si tienes npx)
npx serve .
```

```bash
# VS Code: instala la extensión "Live Server" y haz clic en "Go Live"
```

## Estructura

```
├── index.html          Página principal
├── css/
│   └── style.css       Estilos (paleta marca/colores.md)
├── js/
│   └── app.js          Lógica: mapa, filtros, tarjetas
├── datos/
│   ├── tiendas.xlsx    Fuente original
│   └── tiendas.js      Datos exportados (hoja tiendas_corregido, solo activas)
├── marca/
│   └── colores.md      Paleta de marca
├── DECISIONES.md       Criterios, datos, escala e integración con Django
└── README.md
```

## Dependencias externas

| Librería | Versión | Origen | Costo |
|---|---|---|---|
| Leaflet | 1.9.4 | CDN unpkg | Gratuito |
| OpenStreetMap | — | Tiles vía Leaflet | Gratuito |

No se requiere tarjeta de crédito ni registro en ningún servicio.

## Funcionalidades

- **Filtro por ciudad**: desplegable que muestra solo las ciudades con tiendas activas.
- **Mapa interactivo**: marcadores en rosa (tiendas con coordenadas verificadas) o teal (coordenadas aproximadas). Al hacer clic en un marcador se resalta la tarjeta correspondiente.
- **Sincronización lista ↔ mapa**: seleccionar una tarjeta centra el mapa y abre el popup; seleccionar un marcador resalta la tarjeta y hace scroll hasta ella.
- **"Cómo llegar"**: abre Google Maps con ruta hasta la tienda. Para T007 (sin coordenadas en la fuente) usa la dirección textual.
- **Responsive**: en móvil se muestra en vista de pestañas (Mapa / Lista).

## Notas de datos

Ver [`DECISIONES.md`](DECISIONES.md) para el detalle de imperfecciones encontradas en el Excel y las decisiones tomadas.

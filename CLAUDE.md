# CLAUDE.md: reglas del proyecto

Portal público de tiendas de La Poción (prueba técnica). Se integrará después a una intranet en Django con PostgreSQL.

## Cómo trabajar

- Yo decido y tú propones y ejecutas. Antes de cambios grandes, explica el plan y espera mi aprobación.
- Si algo no puedes verificarlo, dilo; no lo supongas.
- Cambios pequeños y commits separados por tema, con mensajes que digan el porqué.

## Stack

- HTML, CSS y JavaScript sin framework ni paso de compilación. Leaflet 1.9.4 con OpenStreetMap.
- Nada que pida tarjeta de crédito, clave de API o registro.
- La lectura de datos queda aislada para poder cambiarla por la base de datos de Django.

## Marca (`marca/colores.md`)

- Fondo blanco. Rosa `#E50076` para botones y acentos. Púrpura `#5C0F8B` solo como secundario. Gris carbón `#54565A` para texto, nunca como fondo. Teal `#1DCAD3` para datos y apoyo.
- Los colores de producto no van de fondo ni todos a la vez.
- Tipografía: `'TTZ', system-ui, 'Segoe UI', Roboto, sans-serif`.
- No aparecen colores fuera de la paleta.

## Diseño

- Primero el celular (360 px). Zonas táctiles de al menos 44 px.
- Sin aspecto de plantilla genérica: jerarquía clara en la tarjeta y la acción "Cómo llegar" como protagonista.
- Contraste suficiente, uso con teclado y estados vacíos con mensaje útil.

## Seguridad (irá público)

- Todo dato externo se escapa con `esc()` antes de llegar a `innerHTML`.
- Enlaces externos con `rel="noopener noreferrer"`.
- Nunca claves ni datos personales en el repositorio.
- Solo lectura: sin formularios ni escritura.

## Datos

- `datos/tiendas.xlsx` se conserva tal como llegó. La limpieza va en la hoja `tiendas_corregido` y cada corrección se documenta en `DECISIONES.md`.
- Solo se muestran tiendas con estado `Activa`. El filtro de ciudad se arma desde los datos.
- No inventes datos. Si falta un dato, márcalo en la interfaz.

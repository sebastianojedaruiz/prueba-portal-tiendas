# Prompts principales

Cómo dirigí la IA (Claude Code): primero un diagnóstico de los datos y un plan que yo apruebo, luego la construcción con restricciones explícitas, y al final una revisión donde la IA actúa como auditora y no como autora. Las reglas permanentes están en [CLAUDE.md](CLAUDE.md).

## 0 · Los datos los limpié yo, antes de usar la IA

Con Power Query corregí el Excel en la hoja `tiendas_corregido` y dejé intacta la hoja `tiendas`. Así la aplicación lee un dato confiable y la IA no decide en silencio qué se borra. Cada corrección está en [DECISIONES.md](DECISIONES.md).

## 1 · Plan y diagnóstico, sin escribir código

```text
Eres mi par de desarrollo. Yo decido; tú propones y ejecutas.

Contexto: portal público de tiendas de La Poción, para que una clienta encuentre dónde
comprar y abra la navegación hasta la tienda. Más adelante se integrará a una intranet en
Django con PostgreSQL. Es una prueba técnica: se evalúa cómo te dirijo y cómo reviso tu
trabajo.

Lee estos archivos y no cambies nada todavía:
- El enunciado y sus reglas.
- marca/colores.md
- datos/tiendas.xlsx, hojas "tiendas" (original) y "tiendas_corregido" (mi limpieza).

Entrégame:
1. El papel de cada color de la marca, en una línea por color.
2. Las diferencias entre las dos hojas: qué corregí y qué crees que me faltó.
3. Una propuesta de stack y estructura, con razones. Sin servicios de pago ni claves de API.
4. Los riesgos de seguridad para un sitio público.
5. Las preguntas que necesites hacerme.

No generes archivos hasta que apruebe el plan.
```

## 2 · Construcción con restricciones explícitas

```text
Plan aprobado: HTML, CSS y JavaScript sin servidor, Leaflet con OpenStreetMap, y los datos
en datos/tiendas.js tomados de la hoja tiendas_corregido, solo tiendas "Activa". Adicional 
te paso una imagen como fundamento para que sepas como quiero que quede la interfaz. 

Construye la página con estas condiciones:
- Fondo blanco y solo los colores de marca/colores.md, cada uno en su papel.
- Se diseña primero para 360 px. La acción "Cómo llegar" es la protagonista de cada tarjeta.
  Zonas táctiles de al menos 44 px.
- Filtro por ciudad armado desde los datos: solo ofrece ciudades con tiendas para mostrar.
- "Cómo llegar" con enlace de Google Maps, sin clave. Si una tienda no tiene coordenadas
  verificadas, la ruta se calcula por dirección y la interfaz avisa que la ubicación en el
  mapa es aproximada.
- Todo texto que venga de los datos se escapa antes de llegar a innerHTML. Enlaces externos
  con rel="noopener noreferrer".
- La lectura de datos debe poder reemplazarse luego por la base de datos de Django.
- Evita el aspecto de plantilla genérica: jerarquía clara en la tarjeta, estados vacíos con
  mensaje útil y nada de adornos sin función.

No inventes datos. Al terminar, lista las decisiones de diseño que tomaste y por qué,
para que yo las revise.
```

## 3 · Revisión como auditora, sin modificar nada

```text
Ahora actúa como revisora, no como autora. No modifiques ningún archivo: entrégame un
informe.

Revisa como si el sitio fuera a quedar público en internet:
1. Seguridad: texto sin escapar, entradas del usuario, recursos externos sin verificación
   de integridad, cabeceras y secretos en el repositorio.
2. Datos: compara datos/tiendas.js contra la hoja tiendas_corregido y dime si hay
   diferencias. Revisa qué pasa con tiendas sin coordenadas y con ciudades repetidas.
3. Marca: compara el CSS con marca/colores.md (colores, papel de cada uno, fondo y
   tipografía) y dime cada desviación.
4. Móvil: tamaño de botones, desbordes y lectura a 360 px.
5. Requisitos: contrasta el resultado con cada requisito de la prueba.

Formato: tabla con hallazgo, archivo y línea, severidad (alta, media o baja) y arreglo
propuesto. Si no puedes verificar algo, dilo en lugar de suponerlo.
```

## Cómo revisé lo que entregó la IA

- Abrí la página en modo móvil y probé el filtro con cada ciudad, incluida una sin tiendas activas.
- Probé "Cómo llegar" con una tienda normal y con T007, la que no tiene coordenadas.
- Comparé `tiendas.js` con la hoja `tiendas_corregido`.
- Corregí algunas decisones de diseño que no estaban alineadas con la imagen que le pase como guia e hice que revisara
  en varios formatos la aplicación.  

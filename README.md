# Breaking Bug News Lab

Laboratorio guiado para practicar el skill:

Implementar estrategias para la optimizacion del desempeno de aplicaciones de frontend.

En este proyecto la app esta construida con anti-patrones intencionales para romper Core Web Vitals y la puntuacion de Performance en Lighthouse. Tu trabajo es diagnosticar, priorizar y corregir.

## Objetivo de aprendizaje

Al terminar este lab deberias poder:

- Medir y leer correctamente LCP, CLS, INP/TBT y recursos bloqueantes.
- Identificar cuellos de botella de render, red y main thread.
- Aplicar optimizaciones reales en Next.js App Router.
- Validar mejoras con evidencia antes y despues.

## Stack

- Next.js 15 (App Router)
- React
- TypeScript

## Como ejecutar

1. Instala dependencias.

```bash
npm install
```

2. Levanta en desarrollo.

```bash
npm run dev
```

3. Abre la app en `http://localhost:3000`.

4. Ejecuta Lighthouse en modo Mobile y guarda captura del baseline.

## Contexto del problema

La aplicacion fue escrita para fallar en rendimiento:

- Imagen hero sin optimizacion y muy pesada para degradar LCP.
- Banner publicitario con cambios tardios y de tamano para disparar CLS.
- Bloqueos sincronos de CPU para destruir INP/TBT.
- Script bloqueante en head para retrasar parse/render inicial.

## Tu mision

Optimiza sin romper la experiencia funcional del sitio.

La pagina debe seguir mostrando:

- Navbar y banner de anuncios.
- Hero de noticia principal.
- Cuerpo del articulo.
- Seccion de comentarios con filtro y orden.

## Requerimientos de optimizacion

1. Mejorar LCP.

- Cambia imagen principal a estrategia optimizada de Next.
- Define dimensiones estables y evita descargas gigantes innecesarias.
- Elimina recursos que bloquean el render critico.

2. Reducir CLS.

- Reserva espacio del banner desde el primer render.
- Evita cambios bruscos de layout en carga tardia.
- Manten estabilidad visual en desktop y mobile.

3. Mejorar INP/TBT.

- Elimina bloqueos sincronos largos del main thread.
- Divide tareas pesadas en trabajo incremental.
- Mejora respuesta del input y del boton de orden.

4. Mantener calidad general.

- No rompas navegacion ni contenido.
- Mantener TypeScript sin errores.

## Criterios de exito sugeridos

Objetivo minimo para entrega:

- Performance en Lighthouse: 80 o mas.
- LCP: menor o igual a 2.5s.
- CLS: menor o igual a 0.10.
- TBT: menor o igual a 300ms.

Objetivo recomendado (excelente):

- Performance en Lighthouse: 90 o mas.
- LCP: menor o igual a 2.0s.
- CLS: menor o igual a 0.05.
- TBT: menor o igual a 200ms.

## Entregables

1. Codigo optimizado en este mismo proyecto.
2. Breve reporte en markdown con:

- Baseline (antes) con captura o valores.
- Resultado final (despues) con captura o valores.
- Lista de cambios aplicados y por que mejoran CWV.

## Sugerencia de flujo de trabajo

1. Corre Lighthouse baseline.
2. Ataca primero bloqueos de main thread.
3. Corrige estabilidad visual (CLS).
4. Optimiza hero y ruta critica para LCP.
5. Repite medicion y compara.

## Pista pedagogica

Este laboratorio esta disenado para que practiques tecnicas como:

- Carga de imagenes optimizada y con dimensiones estables.
- Reserva de espacio y control de layout shifts.
- Fragmentacion de long tasks y mejoras de respuesta de interaccion.
- Priorizacion de recursos criticos y reduccion de bloqueo de render.

## Regla de oro

No optimices a ciegas. Mide, cambia una cosa importante, vuelve a medir y documenta evidencia.
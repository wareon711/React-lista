# Project memory

## Product intent & audience

- Marco general declarado: "Next generation frontend tooling. It's fast!" — posicionamiento genérico de velocidad/rendimiento.
- App construida en esta sesión: catálogo de productos en React con búsqueda instantánea.
- Audiencia inferida: desarrolladores/usuarios técnicos que evalúan tooling frontend rápido y necesitaban un entregable compartible por link (Bolt o StackBlitz).

## Brand personality & voice

- Voz práctica y orientada a resultados; énfasis en velocidad ("fast").
- Comunicación en español en esta sesión.

## Visual design & UX direction

- Layout: campo de búsqueda arriba; lista de tarjetas de productos debajo.
- Interacción: filtrado en vivo al escribir; coincide por nombre o categoría.
- Componentes UI: tarjetas de catálogo, input de búsqueda, contador de resultados, estado vacío con botón para "mostrar todo".
- UX: feedback inmediato (contador), manejo claro de "sin resultados".

## Decisions, constraints & rationale

- Framework: vite-react.
- Datos de ejemplo en memoria; sin base de datos (suficiente para demo/filtro).
- Estado en memoria para la búsqueda; sin persistencia.
- Build verificado y aprobado; título de página actualizado.
- Entrega: previsualización del proyecto; compartir vía URL de Bolt publicada o subiendo a StackBlitz.

## Open questions & assumptions

- ¿El framing "frontend tooling" describe el proyecto real o solo metadatos del template? Aclarar alcance del producto.
- ¿Se necesita persistencia/JSON remoto más adelante, o basta con datos en memoria?
- ¿Preferencia definitiva entre Bolt URL y StackBlitz como medio de entrega?
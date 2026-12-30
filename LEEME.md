# Desafío Tolkien

Juego de preguntas sobre los libros de Tolkien: 610 preguntas, 10 libros, 5 grandes desafíos y 4 niveles.

## Cómo abrirlo

El juego carga las preguntas de archivos aparte, y el navegador no lo permite si se abre `index.html` con doble clic. Hace falta un servidor local. Con Python instalado, en esta carpeta:

    python -m http.server 8000

Después, abrir http://localhost:8000 en el navegador.

También funciona si se sube la carpeta tal como está a cualquier servicio de páginas estáticas.

## Qué hay en cada archivo

- `index.html`: el juego, con sus estilos y su código.
- `escenas.js`: los paisajes y el camino de cada libro.
- `iconos/`: los botones de los niveles.
- `preguntas/`: un JSON por libro. Cada pregunta tiene `id`, `tema`, `dificultad` (1 a 5), `pregunta`, `respuesta`, `incorrectas` (3) y `dato`.
- `dificultad-preguntas.xlsx`: la planilla con la dificultad de todas las preguntas.
- `revision-preguntas.md`: el informe de la revisión con los libros.

## Para tener en cuenta

- No conviene cambiar los `id`: el contador de preguntas que ya salieron los usa.
- Si una pregunta revela la respuesta de otra del mismo libro, se agrega el par en `PISTAS`, dentro de `index.html`.
- Los puntajes y el contador se guardan en cada navegador. No viajan con esta carpeta ni pasan de la versión de Claude a la local.

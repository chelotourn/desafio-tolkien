# Desafío Tolkien

Juego de preguntas sobre los libros de Tolkien: 610 preguntas, 10 libros, 5 grandes desafíos y 4 niveles.

## Cómo abrirlo

El juego carga las preguntas de archivos aparte, y el navegador no lo permite si se abre `index.html` con doble clic. Hace falta un servidor local. Con Python instalado, en esta carpeta:

    python -m http.server 8000

Después, abrir http://localhost:8000 en el navegador.

También funciona si se sube la carpeta tal como está a cualquier servicio de páginas estáticas.

## Qué hay en cada archivo

- `index.html`: el juego, con sus estilos y su código.
- `config.js`: la conexión con Supabase. Vacío, el juego funciona sin enviar nada.
- `supabase.sql`: las tablas y funciones para crear en Supabase.
- `panel.html`: el panel de uso, con email y contraseña.
- `escenas.js`: los paisajes y el camino de cada libro.
- `iconos/`: los botones de los niveles.
- `preguntas/`: un JSON por libro. Cada pregunta tiene `id`, `tema`, `dificultad` (1 a 5), `pregunta`, `respuesta`, `incorrectas` (3) y `dato`.
- `dificultad-preguntas.xlsx`: la planilla con la dificultad de todas las preguntas.
- `revision-preguntas.md`: el informe de la revisión con los libros.

## Conectar con Supabase

1. Crear un proyecto nuevo en https://supabase.com/dashboard
2. Abrir **SQL Editor**, pegar todo `supabase.sql` y ejecutarlo.
3. En **Authentication**, en la lista de usuarios, crear uno con tu email y una contraseña. Marcar el email como confirmado.
4. Volver a **SQL Editor** y darle permiso para el panel, con ese mismo email:

       insert into public.administradores (usuario)
       select id from auth.users where email = 'tu@email.com'
       on conflict do nothing;

5. Copiar en `config.js` la dirección del proyecto y la *publishable key* (o la vieja *anon public*). Nunca la *secret key* ni la *service_role*.
6. Subir los archivos, jugar una partida y abrir `panel.html`.

Qué se guarda: por cada partida terminada, un identificador anónimo del navegador (y el seudónimo, si se eligió uno), el desafío, el nivel, el puntaje, la fecha y qué preguntas se acertaron. No se guardan nombres reales, emails ni país.

Seudónimos: al terminar la primera partida, el juego ofrece 8 de los 200 que están libres. Si el jugador no elige, queda anónimo. Después puede elegir o cambiar desde las estadísticas. Para sumar más, agregarlos a la lista de `supabase.sql` y ejecutarlo de nuevo. Si no hay conexión, la partida queda en espera y se envía la próxima vez.

Quien abra la página puede ver la clave pública, y con eso podría enviar partidas inventadas. No puede leer ni borrar las guardadas.

## Para tener en cuenta

- No conviene cambiar los `id`: el contador de preguntas que ya salieron los usa.
- Si una pregunta revela la respuesta de otra del mismo libro, se agrega el par en `PISTAS`, dentro de `index.html`.
- Los puntajes y el contador se guardan en cada navegador. No viajan con esta carpeta ni pasan de la versión de Claude a la local.

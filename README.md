<p align="center"><img src="iconos/favicon-512.png" width="140" alt="Una montaña nevada con un dragón rojo volando delante de la luna"></p>

# Desafío Tolkien

Un juego de preguntas y respuestas sobre los libros de J. R. R. Tolkien. Elegís un libro y un nivel, y un caminante avanza por el sendero con cada respuesta.

**[Jugar ahora](https://chelotourn.github.io/desafio-tolkien/)**

## Qué trae

- **610 preguntas** con cuatro opciones y un dato curioso en cada una.
- **10 libros y partes:** *El Hobbit*, los tres tomos de *El Señor de los Anillos*, *El Silmarillion* en cuatro partes, las obras menores y la biografía de Humphrey Carpenter.
- **5 grandes desafíos** de 15 preguntas que mezclan varios libros, incluido «¡Poseo las Varas de los Cinco Magos!».
- **Un paisaje ilustrado** para cada desafío.
- **Preguntas que no se repiten enseguida:** salen primero las que menos viste.
- **Tus estadísticas:** aciertos por libro, últimas partidas y las preguntas que más erraste.
- **Seudónimos** basados en las obras, únicos para cada jugador. También se puede jugar de forma anónima.

## Niveles

Las preguntas tienen una dificultad del 1 al 5.

| Nivel | Preguntas |
|---|---|
| Nazgûl | Dificultad 1 y 2, y algunas de 3 |
| Sauron | Dificultad 2 y 3, y algunas de 4 |
| Morgoth | Solo dificultad 4 y 5 |
| Frodo | Un viaje: la primera mitad de 1 a 3 y la segunda de 3 a 5 |

## Probarlo en tu computadora

Es una página estática, sin instalación ni compilación. Necesita un servidor local porque carga las preguntas de archivos aparte. Con Python instalado, en la carpeta del proyecto:

```bash
python -m http.server 8000
```

Después abrí http://localhost:8000

Las partidas que juegues así también se envían a la base configurada en `config.js`. Para evitarlo, dejá vacíos sus dos valores.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | El juego |
| `escenas.js` | Los paisajes |
| `preguntas/` | Las preguntas, un JSON por libro |
| `iconos/` | Los botones de los niveles y el icono de la página |
| `config.js` | La conexión con Supabase |
| `supabase.sql` | Las tablas y funciones de la base |
| `panel.html` | El panel de uso, con acceso privado |
| `manifest.webmanifest` | El nombre y el icono al agregarlo a la pantalla de inicio |

Cada pregunta tiene este formato:

```json
{
  "id": 1,
  "tema": "Objetos",
  "dificultad": 2,
  "pregunta": "¿…?",
  "respuesta": "La correcta",
  "incorrectas": ["Otra", "Otra más", "Y otra"],
  "dato": "Un comentario que aparece después de responder."
}
```

Si agregás preguntas, no cambies los `id` existentes: el juego los usa para saber cuáles ya salieron.

## Usar tu propia base de datos

Es opcional. Sin conexión, el juego funciona igual y guarda el progreso solo en el navegador.

1. Creá un proyecto en [Supabase](https://supabase.com/dashboard).
2. Ejecutá `supabase.sql` completo en **SQL Editor**.
3. En **Authentication → Users**, creá un usuario con email y contraseña para el panel.
4. Dale permiso de administrador, con ese mismo email:

   ```sql
   insert into public.administradores (usuario)
   select id from auth.users where email = 'tu@email.com'
   on conflict do nothing;
   ```

5. Copiá en `config.js` la dirección del proyecto y la *publishable key*. Nunca pongas ahí la *secret key* ni la *service_role*.

## Privacidad

Al terminar una partida se guardan el desafío, el nivel, el puntaje, la fecha y qué preguntas se acertaron, junto con un identificador al azar del navegador y el seudónimo, si se eligió uno. No se piden nombres ni emails a los jugadores.

## Licencia

El código está bajo la [licencia MIT](LICENSE).

Es un proyecto de aficionado, sin relación con los herederos de Tolkien ni con sus editoriales. Los nombres, personajes y obras pertenecen a sus respectivos titulares, y la licencia no los alcanza.

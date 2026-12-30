<p align="center"><img src="iconos/favicon-512.png" width="260" alt="Una montaña nevada con un dragón rojo volando delante de la luna"></p>

# Desafío Tolkien

Un juego de preguntas y respuestas sobre los libros de J. R. R. Tolkien. Elegís un libro y un nivel, y un caminante avanza por el sendero con cada respuesta.

**Probalo acá: https://chelotourn.github.io/desafio-tolkien/**

Es un proyecto gratuito, hecho por fans y para fans. No tiene relación con el Tolkien Estate ni con ninguna editorial.

## Qué trae

- **610 preguntas** con cuatro opciones y un dato curioso en cada una.
- **10 libros y partes:** *El Hobbit*, los tres tomos de *El Señor de los Anillos*, *El Silmarillion* en cuatro partes, las obras menores y la biografía de Humphrey Carpenter.
- **5 grandes desafíos** de 15 preguntas que mezclan varios libros, incluido «¡Poseo las Varas de los Cinco Magos!».
- **Un paisaje ilustrado** para cada desafío.
- **Mensajes finales personalizados** para cada desafío, según tu puntaje. Y si hacés una partida perfecta en el nivel Morgoth, te espera una sorpresa.
- **Preguntas que no se repiten enseguida:** salen primero las que menos viste.
- **Tus estadísticas:** aciertos por libro, últimas partidas y las preguntas que más erraste, en total o por nivel.
- **Seudónimos** basados en las obras, únicos para cada jugador. También se puede jugar de forma anónima.
- **El mismo progreso en todos tus dispositivos:** con seudónimo tenés un código de recuperación en las estadísticas. En la portada, «Conozco la frase que abre la puerta» lo pide y trae tus puntajes.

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
| `supabase.sql` | Las tablas y funciones de la base de datos |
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

## Datos y privacidad

El progreso se guarda en el navegador y en una base de datos en Supabase, que permite seguir en otro dispositivo. Al terminar una partida se guardan el desafío, el nivel, el puntaje, la fecha y qué preguntas se acertaron, junto con un identificador al azar del navegador y el seudónimo, si se eligió uno. No se piden nombres ni emails a los jugadores.

El código de recuperación es la única llave de cada seudónimo: quien lo tenga puede entrar a ese progreso.

## Licencia

El código está bajo la [licencia MIT](LICENSE).

Los nombres, personajes y obras de Tolkien pertenecen a sus respectivos titulares, y la licencia no los alcanza.

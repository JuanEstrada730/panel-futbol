# Panel de resultados de fútbol

Proyecto de la materia hecho con React. Es una página para un torneo de fútbol aficionado donde se registran los resultados de los partidos y la tabla de posiciones se actualiza sola. En esta segunda entrega los datos ya no se guardan en el navegador, los guarda un backend hecho con Node y Express.

**Autor:** Juan David Estrada Piñeros
**Universidad:** Universidad de la Costa

## Qué hace

- Muestra 6 equipos de la liga colombiana con su escudo.
- Permite registrar un partido escogiendo local, visitante y el marcador.
- Valida que no se escoja el mismo equipo dos veces y que los goles sean números enteros mayores o iguales a 0. Esto se revisa en el formulario y otra vez en el servidor.
- Muestra todos los partidos registrados y se pueden filtrar por equipo.
- Cada partido del historial tiene un botón para eliminarlo.
- La tabla de posiciones calcula PJ, PG, PE, PP, GF, GC, DG y puntos (3 por victoria, 1 por empate, 0 por derrota). Se ordena por puntos, luego diferencia de goles y luego goles a favor.
- Si no hay partidos sale un mensaje avisando.
- Si el servidor está apagado, la página avisa que no se pudo conectar.
- Se ve bien en el celular.

## Tecnologías

- Frontend: React con componentes funcionales y Hooks (useState y useEffect), con Vite.
- Backend: Node.js con Express y cors.

## Cómo correrlo

Primero hay que tener Node.js instalado. Se necesitan dos terminales, una para el backend y otra para el frontend.

Backend (terminal 1):

```
cd backend
npm install
npm start
```

Tiene que salir el mensaje "Servidor corriendo en http://localhost:3000".

Frontend (terminal 2, en la carpeta principal del proyecto):

```
npm install
npm run dev
```

Después se abre en el navegador la dirección que sale en la terminal (casi siempre `http://localhost:5173`). Si el backend no está corriendo, la página muestra un mensaje de error.

## API

El backend responde en `http://localhost:3000/api`.

| Método | Ruta | Qué hace |
| --- | --- | --- |
| GET | `/api/equipos` | devuelve los equipos |
| GET | `/api/partidos` | devuelve los partidos registrados |
| POST | `/api/partidos` | registra un partido, recibe `localId`, `visitanteId`, `golesLocal` y `golesVisitante` |
| DELETE | `/api/partidos/:id` | elimina un partido |

Si los datos del POST no son válidos responde 400 con un campo `mensaje`. Si el partido que se quiere eliminar no existe responde 404.

## Archivos del proyecto

- `backend/server.js`: el servidor con las rutas de la API
- `src/App.jsx`: componente principal, pide los datos al backend y tiene los estados
- `src/utils/api.js`: funciones que hacen los fetch al backend
- `src/utils/tabla.js`: función que calcula la tabla
- `src/components`: tarjeta de equipo, escudo, formulario, resultado de un partido, historial y tabla
- `public/img`: escudos de los equipos
- `src/index.css`: estilos

## Notas

No usa base de datos. Los partidos se guardan en la memoria del servidor, así que se mantienen aunque se recargue la página, pero se borran si se apaga y se vuelve a prender el backend. La tabla de posiciones se calcula en el frontend a partir de los partidos que manda la API.

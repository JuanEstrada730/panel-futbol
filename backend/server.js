import express from "express"
import cors from "cors"

const app = express()
const PUERTO = 3000

app.use(cors())
app.use(express.json())

const equipos = [
  { id: 1, nombre: "Atlético Nacional", escudo: "/img/nacional.png" },
  { id: 2, nombre: "Millonarios", escudo: "/img/millonarios.png" },
  { id: 3, nombre: "América de Cali", escudo: "/img/america de cali.png" },
  { id: 4, nombre: "Junior", escudo: "/img/junior.png" },
  { id: 5, nombre: "Deportes Tolima", escudo: "/img/tolima.png" },
  { id: 6, nombre: "Once Caldas", escudo: "/img/once caldas.png" },
]

let partidos = []
let siguienteId = 1

app.get("/api/equipos", (req, res) => {
  res.json(equipos)
})

app.get("/api/partidos", (req, res) => {
  res.json(partidos)
})

app.post("/api/partidos", (req, res) => {
  const datos = req.body || {}
  const { localId, visitanteId, golesLocal, golesVisitante } = datos

  const local = equipos.find((equipo) => equipo.id === localId)
  const visitante = equipos.find((equipo) => equipo.id === visitanteId)

  if (!local || !visitante) {
    return res
      .status(400)
      .json({ mensaje: "Debes seleccionar el equipo local y el visitante." })
  }

  if (localId === visitanteId) {
    return res
      .status(400)
      .json({ mensaje: "El equipo local y el visitante no pueden ser el mismo." })
  }

  const golesValidos =
    Number.isInteger(golesLocal) &&
    golesLocal >= 0 &&
    Number.isInteger(golesVisitante) &&
    golesVisitante >= 0

  if (!golesValidos) {
    return res.status(400).json({
      mensaje: "Los marcadores deben ser números enteros mayores o iguales a 0.",
    })
  }

  const partido = {
    id: siguienteId,
    localId,
    visitanteId,
    golesLocal,
    golesVisitante,
  }

  siguienteId++
  partidos.push(partido)

  res.status(201).json(partido)
})

app.delete("/api/partidos/:id", (req, res) => {
  const id = Number(req.params.id)
  const existe = partidos.some((partido) => partido.id === id)

  if (!existe) {
    return res.status(404).json({ mensaje: "El partido no existe." })
  }

  partidos = partidos.filter((partido) => partido.id !== id)
  res.json({ mensaje: "Partido eliminado." })
})

app.listen(PUERTO, () => {
  console.log(`Servidor corriendo en http://localhost:${PUERTO}`)
})

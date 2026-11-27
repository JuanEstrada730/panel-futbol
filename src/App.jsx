import { useState, useEffect } from "react"
import {
  obtenerEquipos,
  obtenerPartidos,
  crearPartido,
  borrarPartido,
} from "./utils/api"
import TarjetaEquipo from "./components/TarjetaEquipo"
import FormularioPartido from "./components/FormularioPartido"
import HistorialPartidos from "./components/HistorialPartidos"
import TablaPosiciones from "./components/TablaPosiciones"

function App() {
  const [equipos, setEquipos] = useState([])
  const [partidos, setPartidos] = useState([])
  const [filtroEquipo, setFiltroEquipo] = useState("todos")
  const [cargando, setCargando] = useState(true)
  const [errorServidor, setErrorServidor] = useState("")

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const equiposServidor = await obtenerEquipos()
        const partidosServidor = await obtenerPartidos()
        setEquipos(equiposServidor)
        setPartidos(partidosServidor)
      } catch (error) {
        setErrorServidor(error.message)
      }
      setCargando(false)
    }

    cargarDatos()
  }, [])

  const agregarPartido = async (partido) => {
    const nuevoPartido = await crearPartido(partido)
    setPartidos((anteriores) => [...anteriores, nuevoPartido])
    setErrorServidor("")
    return nuevoPartido
  }

  const eliminarPartido = async (id) => {
    try {
      await borrarPartido(id)
      setPartidos((anteriores) => anteriores.filter((partido) => partido.id !== id))
      setErrorServidor("")
    } catch (error) {
      setErrorServidor(error.message)
    }
  }

  if (cargando) {
    return <p>Cargando datos...</p>
  }

  if (equipos.length === 0) {
    return (
      <div className="app">
        <h1>Panel de Resultados</h1>
        <p className="error">{errorServidor}</p>
        <p>Revisa que el backend esté corriendo y recarga la página.</p>
      </div>
    )
  }

  return (
    <div className="app">
      <header>
        <h1>Panel de Resultados</h1>
        <p>Torneo de fútbol aficionado</p>
      </header>

      {errorServidor && <p className="error">{errorServidor}</p>}

      <section className="seccion">
        <h2>Equipos</h2>
        <div className="equipos">
          {equipos.map((equipo) => (
            <TarjetaEquipo key={equipo.id} equipo={equipo} />
          ))}
        </div>
      </section>

      <FormularioPartido equipos={equipos} onAgregar={agregarPartido} />

      <HistorialPartidos
        equipos={equipos}
        partidos={partidos}
        filtroEquipo={filtroEquipo}
        onFiltrar={setFiltroEquipo}
        onEliminar={eliminarPartido}
      />

      <TablaPosiciones equipos={equipos} partidos={partidos} />
    </div>
  )
}

export default App

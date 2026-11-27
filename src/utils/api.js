const URL_API = "http://localhost:3000/api"

async function pedir(ruta, opciones) {
  let respuesta

  try {
    respuesta = await fetch(`${URL_API}${ruta}`, opciones)
  } catch {
    throw new Error("No se pudo conectar con el servidor.")
  }

  const datos = await respuesta.json().catch(() => ({}))

  if (!respuesta.ok) {
    throw new Error(datos.mensaje || "Ocurrió un error en el servidor.")
  }

  return datos
}

export function obtenerEquipos() {
  return pedir("/equipos")
}

export function obtenerPartidos() {
  return pedir("/partidos")
}

export function crearPartido(partido) {
  return pedir("/partidos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(partido),
  })
}

export function borrarPartido(id) {
  return pedir(`/partidos/${id}`, { method: "DELETE" })
}

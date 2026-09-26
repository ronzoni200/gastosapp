import { useEffect, useState } from "react"

import Fijos from "./componentes/fijos"
import Inicio from "./componentes/inicio"
import Alimentos from "./componentes/alimentos/alimentos"
import Combustible from "./componentes/combustibles/combustible"
import Medicamentos from "./componentes/medicamentos/medicamentos"
import Otros from "./componentes/otros/otros"
import Login from "./auth/login"
import Ingresos from "./componentes/ingresos/ingresos"

import { escucharEstadoAuth } from "./fnFirebase/helperAuth"
import { useAuthStore } from "./store/authStore"

function App() {
  const usuario = useAuthStore(
    (state) => state.usuario
  )

  const cargando = useAuthStore(
    (state) => state.cargando
  )

  const establecerUsuario = useAuthStore(
    (state) => state.establecerUsuario
  )

const [pantalla, setPantalla] = useState<
  | "inicio"
  | "mensuales"
  | "ingresos"
  | "alimentos"
  | "combustible"
  | "medicamentos"
  | "otros"
>("inicio")

  useEffect(() => {
    const cancelarEscucha = escucharEstadoAuth(
      (usuarioActual) => {
        establecerUsuario(usuarioActual)
      }
    )

    return () => cancelarEscucha()
  }, [establecerUsuario])

  if (cargando) {
    return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">
          Cargando...
        </p>
      </main>
    )
  }

  if (!usuario) {
    return <Login />
  }

  if (pantalla === "mensuales") {
    return (
      <>
        <button
          onClick={() => setPantalla("inicio")}
          className="m-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium text-gray-800"
        >
          ← Volver
        </button>

        <Fijos />
      </>
    )
  }

  if (pantalla === "ingresos") {
  return (
    <>
      <button
        onClick={() => setPantalla("inicio")}
        className="m-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium text-gray-800"
      >
        ← Volver
      </button>

      <Ingresos />
    </>
  )
}

  if (pantalla === "alimentos") {
    return (
      <>
        <button
          onClick={() => setPantalla("inicio")}
          className="m-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium text-gray-800"
        >
          ← Volver
        </button>

        <Alimentos />
      </>
    )
  }

  if (pantalla === "combustible") {
    return (
      <>
        <button
          onClick={() => setPantalla("inicio")}
          className="m-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium text-gray-800"
        >
          ← Volver
        </button>

        <Combustible />
      </>
    )
  }

  if (pantalla === "medicamentos") {
    return (
      <>
        <button
          onClick={() => setPantalla("inicio")}
          className="m-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium text-gray-800"
        >
          ← Volver
        </button>

        <Medicamentos />
      </>
    )
  }

  if (pantalla === "otros") {
    return (
      <>
        <button
          onClick={() => setPantalla("inicio")}
          className="m-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium text-gray-800"
        >
          ← Volver
        </button>

        <Otros />
      </>
    )
  }

  return (
    <Inicio
      abrirMensuales={() =>
        setPantalla("mensuales")
      }
      abrirAlimentos={() =>
        setPantalla("alimentos")
      }
      abrirCombustible={() =>
        setPantalla("combustible")
      }
      abrirMedicamentos={() =>
        setPantalla("medicamentos")
      }
      abrirOtros={() =>
        setPantalla("otros")
      }

      abrirIngresos={() =>
        setPantalla("ingresos")
      }
    />
  )
}

export default App

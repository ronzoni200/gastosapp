import { useEffect, useState } from "react"

import Fijos from "./componentes/fijos"
import Inicio from "./componentes/inicio/inicio"
import Alimentos from "./componentes/alimentos/alimentos"
import Combustible from "./componentes/combustibles/combustible"
import Medicamentos from "./componentes/medicamentos/medicamentos"
import Otros from "./componentes/otros/otros"
import Login from "./auth/login"
import Ingresos from "./componentes/ingresos/ingresos"
import type { Pantalla } from "./types/gastos"
import { escucharEstadoAuth } from "./fnFirebase/helperAuth"
import { useAuthStore } from "./store/authStore"
import BtnVolver from "./componentes/btnVolver"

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

const [pantalla, setPantalla] = useState<Pantalla>("inicio")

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
      <div className="min-h-screen bg-[#0B0D10]">
        <BtnVolver setPantalla={setPantalla} />
        <Fijos />
      </div>
    )
  }

  if (pantalla === "ingresos") {
  return (
    <div className="min-h-screen bg-[#0B0D10]">
      <BtnVolver setPantalla={setPantalla} />
      <Ingresos />
    </div>
  )
}

  if (pantalla === "alimentos") {
    return (
      <div className="min-h-screen bg-[#0B0D10]">
        <BtnVolver setPantalla={setPantalla} />
        <Alimentos />
      </div>
    )
  }

  if (pantalla === "combustible") {
    return (
      <div className="min-h-screen bg-[#0B0D10]">
        <BtnVolver setPantalla={setPantalla} />
        <Combustible />
      </div>
    )
  }

  if (pantalla === "medicamentos") {
    return (
      <div className="min-h-screen bg-[#0B0D10]">
        <BtnVolver setPantalla={setPantalla} />
        <Medicamentos />
      </div>
    )
  }

  if (pantalla === "otros") {
    return (
      <div className="min-h-screen bg-[#0B0D10]">
        <BtnVolver setPantalla={setPantalla} />
        <Otros />
      </div>
    )
  }


return (
  <div className="min-h-screen bg-[#0B0D10] text-gray-100">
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
  </div>
)
}

export default App

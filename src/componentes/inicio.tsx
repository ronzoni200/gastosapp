import { usePeriodoStore } from "../store/periodoStore"

type Props = {
  abrirMensuales: () => void
  abrirIngresos: () => void
  abrirAlimentos: () => void
  abrirCombustible: () => void
  abrirMedicamentos: () => void
  abrirOtros: () => void
}

export default function Inicio({
  abrirMensuales,
  abrirIngresos,
  abrirAlimentos,
  abrirCombustible,
  abrirMedicamentos,
  abrirOtros,
}: Props) {
  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  const cambiarPeriodo = usePeriodoStore(
    (state) => state.cambiarPeriodo
  )

  const [anio, mes] = periodoSeleccionado.split("-").map(Number)

  const nombreMes = new Date(
    anio,
    mes - 1,
    1
  ).toLocaleDateString("es-AR", {
    month: "long",
  })

  const cambiarMes = (cantidad: number) => {
    const fecha = new Date(
      anio,
      mes - 1 + cantidad,
      1
    )

    const nuevoAnio = fecha.getFullYear()
    const nuevoMes = String(
      fecha.getMonth() + 1
    ).padStart(2, "0")

    cambiarPeriodo(
      `${nuevoAnio}-${nuevoMes}`
    )
  }

  return (
    <main className="w-full max-w-5xl mx-auto px-4 py-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Mis gastos
        </h1>

        <p className="text-gray-500 mt-1">
          Elegí una categoría para administrar tus gastos.
        </p>
      </div>

      {/* Selector de período */}
      <div className="mb-8 flex items-center justify-center gap-4">

        <button
          onClick={() => cambiarMes(-1)}
          className="w-10 h-10 rounded-lg bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-xl"
        >
          ←
        </button>

        <div className="min-w-[180px] text-center">
          <p className="text-sm text-gray-500">
            Período
          </p>

          <p className="text-xl font-semibold text-gray-800 capitalize">
            {nombreMes} {anio}
          </p>
        </div>

        <button
          onClick={() => cambiarMes(1)}
          className="w-10 h-10 rounded-lg bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-xl"
        >
          →
        </button>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        <button
          onClick={abrirMensuales}
          className="bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="text-3xl mb-3">
            📅
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Mensuales
          </h2>
        </button>

        <button
          onClick={abrirIngresos}
          className="bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="text-3xl mb-3">
            💰
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Ingresos
          </h2>
        </button>

        <button
          onClick={abrirAlimentos}
          className="bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="text-3xl mb-3">
            🛒
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Alimentos
          </h2>
        </button>

        <button
          onClick={abrirCombustible}
          className="bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="text-3xl mb-3">
            ⛽
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Combustible
          </h2>
        </button>

        <button
          onClick={abrirMedicamentos}
          className="bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="text-3xl mb-3">
            💊
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Medicamentos
          </h2>
        </button>

        <button
          onClick={abrirOtros}
          className="bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="text-3xl mb-3">
            📦
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Otros
          </h2>
        </button>

      </div>
    </main>
  )
}
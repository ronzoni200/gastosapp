import { useEffect } from "react"

import { useOtrosStore } from "../../store/otrosStore"
import { usePeriodoStore } from "../../store/periodoStore"

import FormuOtros from "./formuOtros"
import OtrosItems from "./otrosItems"

export default function Otros() {
  const {
    gastosOtros,
    mostrarFormulario,
    cargarGastosOtros,
    mostrarForm,
    comenzarEdicion,
    cargando,
    guardando,
    eliminando,
  } = useOtrosStore()

  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  useEffect(() => {
    cargarGastosOtros()
  }, [cargarGastosOtros])

  const gastosDelPeriodo =
    gastosOtros.filter(
      (gasto) =>
        gasto.periodo === periodoSeleccionado
    )

  const total = gastosDelPeriodo.reduce(
    (acumulado, gasto) =>
      acumulado + gasto.monto,
    0
  )

  const [anio, mes] = periodoSeleccionado
    .split("-")
    .map(Number)

  const nombreMes = new Date(
    anio,
    mes - 1,
    1
  ).toLocaleDateString("es-AR", {
    month: "long",
  })

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pb-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Otros
        </h1>

        <p className="text-sm sm:text-base text-gray-500 mt-1 capitalize">
          {nombreMes} {anio}
        </p>

        <p className="text-sm sm:text-base text-gray-500 mt-1">
          Registrá otros gastos del hogar
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6 mb-6">
        <p className="text-sm text-gray-500">
          Total gastado
        </p>

        <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
          ${total.toLocaleString("es-AR")}
        </p>
      </div>

      <div className="mb-6">
        <button
          onClick={mostrarForm}
          disabled={
            cargando ||
            guardando ||
            eliminando
          }
          className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + Agregar gasto
        </button>
      </div>

      {mostrarFormulario && (
        <FormuOtros />
      )}

      {cargando ? (
        <p className="text-center text-gray-500 py-6">
          Cargando gastos...
        </p>
      ) : gastosDelPeriodo.length > 0 ? (
        <OtrosItems
          gastos={gastosDelPeriodo}
          comenzarEditar={comenzarEdicion}
          guardando={guardando}
          eliminando={eliminando}
        />
      ) : (
        <div className="text-center py-10 text-gray-500">
          No hay otros gastos registrados
          para este período.
        </div>
      )}
    </main>
  )
}
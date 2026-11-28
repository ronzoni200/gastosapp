import { useEffect } from "react"
import { ordenarPorFechaDesc } from "../../utils/ordenar"
import { useCombustibleStore } from "../../store/combustibleStore"
import { usePeriodoStore } from "../../store/periodoStore"
import FormuCombustible from "./formuCombustible"
import CombustibleItems from "./combustibleItems"

export default function Combustible() {
  const {
    gastosCombustible,
    mostrarFormulario,
    cargarGastosCombustible,
    mostrarForm,
    comenzarEdicion,
    cargando,
    guardando,
    eliminando,
  } = useCombustibleStore()

  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  useEffect(() => {
    cargarGastosCombustible()
  }, [cargarGastosCombustible])

  const gastosDelPeriodo = ordenarPorFechaDesc(
    gastosCombustible.filter(
      (gasto) =>
        gasto.periodo === periodoSeleccionado
    )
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
    <main className="max-w-4xl mx-auto px-4 sm:px-3 pb-4">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-white uppercase">
          Combustible
        </h1>

        <p className="text-sm sm:text-base text-white mt-1 capitalize">
          {nombreMes} {anio}
        </p>
      </div>

      <p className="text-lg font-semibold text-blue-200 my-2">
          TOTAL :{" "}
          <span className="text-blue-200 font-bold text-2xl">
            ${total.toLocaleString("es-AR")}
          </span>
        </p>

      <div className="mb-6">
        <button
          onClick={mostrarForm}
          disabled={cargando || guardando || eliminando}
          className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + Agregar gasto
        </button>
      </div>

      {mostrarFormulario && (
        <FormuCombustible />
      )}

      {cargando ? (
        <p className="text-center text-gray-500 py-6">
          Cargando gastos...
        </p>
      ) : gastosDelPeriodo.length > 0 ? (
        <CombustibleItems
          gastos={gastosDelPeriodo}
          comenzarEditar={comenzarEdicion}
          guardando={guardando}
          eliminando={eliminando}
        />
      ) : (
        <div className="text-center py-10 text-gray-500">
          No hay gastos de combustible
          registrados para este período.
        </div>
      )}
    </main>
  )
}
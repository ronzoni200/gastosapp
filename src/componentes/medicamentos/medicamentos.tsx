import { useEffect } from "react"
import { ordenarPorFechaDesc } from "../../utils/ordenar"

import { useMedicamentosStore } from "../../store/medicamentosStore"
import { usePeriodoStore } from "../../store/periodoStore"

import FormuMedicamentos from "./formuMedicamentos"
import MedicamentosItems from "./medicamentosItems"

export default function Medicamentos() {
  const {
    gastosMedicamentos,
    mostrarFormulario,
    cargarGastosMedicamentos,
    mostrarForm,
    comenzarEdicion,
    cargando,
    guardando,
    eliminando,
  } = useMedicamentosStore()

  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  useEffect(() => {
    cargarGastosMedicamentos()
  }, [cargarGastosMedicamentos])

  const gastosDelPeriodo =
    ordenarPorFechaDesc(
      gastosMedicamentos.filter(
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
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pb-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-white uppercase">
          Medicamentos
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
        <FormuMedicamentos />
      )}

      {cargando ? (
        <p className="text-center text-gray-500 py-6">
          Cargando gastos...
        </p>
      ) : gastosDelPeriodo.length > 0 ? (
        <MedicamentosItems
          gastos={gastosDelPeriodo}
          comenzarEditar={comenzarEdicion}
          guardando={guardando}
          eliminando={eliminando}
        />
      ) : (
        <div className="text-center py-10 text-gray-500">
          No hay gastos de medicamentos
          registrados para este período.
        </div>
      )}
    </main>
  )
}
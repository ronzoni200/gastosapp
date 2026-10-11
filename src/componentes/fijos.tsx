import { useEffect } from "react"
import { useGastosStore } from "../store/gastosStore"
import { usePeriodoStore } from "../store/periodoStore"
import BtnAgregarGasto from "./gastosFijos/btnAgregarGasto"
import FormuGastoFijo from "./gastosFijos/formuGastoFijo"
import FijosItems from "./gastosFijos/fijosItems"

export default function Fijos() {
  const gastosFijos = useGastosStore(
    (state) => state.gastosFijos
  )

  const mostrarFormulario = useGastosStore(
    (state) => state.mostrarFormulario
  )

  const cargarGastosFijos = useGastosStore(
    (state) => state.cargarGastosFijos
  )

  const mostrarForm = useGastosStore(
    (state) => state.mostrarForm
  )

  const comenzarEdicion = useGastosStore(
    (state) => state.comenzarEdicion
  )

  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  useEffect(() => {
    cargarGastosFijos()
  }, [cargarGastosFijos])

  const gastosDelPeriodo = gastosFijos.filter(
    (gasto) =>
      gasto.periodo === periodoSeleccionado
  )

  const totalGastosFijos = gastosDelPeriodo.reduce(
    (total, gasto) => total + gasto.monto,
    0
  )

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-6">

      {/* Título */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">

        <div>
          <h2 className="text-2xl font-bold text-white uppercase">
            Gastos mensuales
          </h2>
        </div>

        <p className="text-lg font-semibold text-blue-200 mt-2">
          TOTAL :{" "}
          <span className="text-blue-200 font-bold text-2xl">
            ${totalGastosFijos.toLocaleString("es-AR")}
          </span>
        </p>

        <BtnAgregarGasto
          onClick={mostrarForm}
        />
      </div>

      {/* Formulario */}
      {mostrarFormulario && (
        <FormuGastoFijo />
      )}

      {/* Lista */}
      <FijosItems
        comenzarEditar={comenzarEdicion}
      />

    </section>
  )
}

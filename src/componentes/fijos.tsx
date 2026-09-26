import { useEffect } from "react"
import { useGastosStore } from "../store/gastosStore"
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

  const cargarPagosMensuales = useGastosStore(
    (state) => state.cargarPagosMensuales
  )

  const mostrarForm = useGastosStore(
    (state) => state.mostrarForm
  )

  const comenzarEdicion = useGastosStore(
    (state) => state.comenzarEdicion
  )

  useEffect(() => {
    cargarGastosFijos()
    cargarPagosMensuales()
  }, [
    cargarGastosFijos,
    cargarPagosMensuales,
  ])

  const totalGastosFijos = gastosFijos.reduce(
    (total, gasto) => total + gasto.monto,
    0
  )

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-6">

      {/* Título */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Gastos fijos
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Administrá tus gastos mensuales
          </p>
        </div>

        <p className="text-lg font-semibold text-gray-800 mt-2">
          Total mensual:{" "}
          <span className="text-blue-600">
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

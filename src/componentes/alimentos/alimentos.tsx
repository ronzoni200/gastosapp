import { useEffect } from "react"

import { useAlimentosStore } from "../../store/alimentosStore"
import { usePeriodoStore } from "../../store/periodoStore"

import FormuAlimentos from "./formuAlimentos"
import AlimentosItems from "./alimentosItems"

export default function Alimentos() {
  const gastosAlimentos =
    useAlimentosStore(
      (state) => state.gastosAlimentos
    )

  const mostrarFormulario =
    useAlimentosStore(
      (state) => state.mostrarFormulario
    )

  const cargando =
    useAlimentosStore(
      (state) => state.cargando
    )

  const guardando =
    useAlimentosStore(
      (state) => state.guardando
    )

  const eliminando =
    useAlimentosStore(
      (state) => state.eliminando
    )

  const cargarGastosAlimentos =
    useAlimentosStore(
      (state) =>
        state.cargarGastosAlimentos
    )

  const mostrarForm =
    useAlimentosStore(
      (state) => state.mostrarForm
    )

  const comenzarEdicion =
    useAlimentosStore(
      (state) => state.comenzarEdicion
    )

  const periodoSeleccionado =
    usePeriodoStore(
      (state) =>
        state.periodoSeleccionado
    )

  useEffect(() => {
    cargarGastosAlimentos()
  }, [cargarGastosAlimentos])

  const gastosDelPeriodo =
    gastosAlimentos.filter(
      (gasto) =>
        gasto.periodo ===
        periodoSeleccionado
    )

  const totalGastosAlimentos =
    gastosDelPeriodo.reduce(
      (total, gasto) =>
        total + gasto.monto,
      0
    )

  const [anio, mes] =
    periodoSeleccionado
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
    <section className="w-full max-w-5xl mx-auto px-4 py-6">

      {/* Encabezado */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Alimentos
          </h2>

          <p className="text-sm text-gray-500 mt-1 capitalize">
            Administrá tus gastos de alimentos ·{" "}
            {nombreMes} {anio}
          </p>

          <p className="text-lg font-semibold text-gray-800 mt-2">
            Total del mes:{" "}
            <span className="text-blue-600">
              $
              {totalGastosAlimentos.toLocaleString(
                "es-AR"
              )}
            </span>
          </p>
        </div>

        <button
          onClick={mostrarForm}
          disabled={
            guardando ||
            eliminando
          }
          className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + Agregar gasto
        </button>

      </div>

      {/* Formulario */}
      {mostrarFormulario && (
        <FormuAlimentos />
      )}

      {/* Cargando */}
      {cargando && (
        <p className="text-center text-gray-500 py-6">
          Cargando gastos...
        </p>
      )}

      {/* Lista */}
      {!cargando &&
        gastosDelPeriodo.length === 0 && (
          <div className="bg-white border border-dashed border-gray-300 rounded-xl p-8 text-center">

            <p className="text-gray-500">
              Todavía no tenés gastos de
              alimentos cargados para este
              período.
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Agregá tu primer gasto para
              comenzar.
            </p>

          </div>
        )}

      {!cargando &&
        gastosDelPeriodo.length > 0 && (
          <AlimentosItems
            gastos={gastosDelPeriodo}
            comenzarEditar={comenzarEdicion}
            guardando={guardando}
            eliminando={eliminando}
          />
        )}

    </section>
  )
}
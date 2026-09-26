import { useEffect } from "react"
import { useCombustibleStore } from "../../store/combustibleStore"
import FormuCombustible from "./formuCombustible"
import CombustibleItems from "./combustibleItems"

export default function Combustible() {
  const {
    gastosCombustible,
    mostrarFormulario,
    cargarGastosCombustible,
    mostrarForm,
    comenzarEdicion,
  } = useCombustibleStore()

  useEffect(() => {
    cargarGastosCombustible()
  }, [cargarGastosCombustible])

  const total = gastosCombustible.reduce(
    (acumulado, gasto) =>
      acumulado + gasto.monto,
    0
  )

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pb-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Combustible
        </h1>

        <p className="text-sm sm:text-base text-gray-500 mt-1">
          Registrá tus gastos de nafta y GNC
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
          className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg transition"
        >
          + Agregar gasto
        </button>
      </div>

      {mostrarFormulario && <FormuCombustible />}

      {gastosCombustible.length > 0 ? (
        <CombustibleItems
          comenzarEditar={comenzarEdicion}
        />
      ) : (
        <div className="text-center py-10 text-gray-500">
          Todavía no hay gastos de combustible.
        </div>
      )}
    </main>
  )
}
import type { Ingreso } from "../../types/gastos"
import {
  obtenerNombrePorUid,
} from "../../fnFirebase/helperUsuarios"

type Props = {
  ingresos: Ingreso[]
  cargando: boolean
  guardando: boolean
  eliminando: boolean

  comenzarEdicion: (id: string) => void
  borrar: (
    id: string,
    detalle: string
  ) => void
}

export default function IngresosItems({
  ingresos,
  cargando,
  guardando,
  eliminando,
  comenzarEdicion,
  borrar,
}: Props) {
  if (cargando) {
    return (
      <p className="text-center text-gray-500 py-6">
        Cargando ingresos...
      </p>
    )
  }

  if (ingresos.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
        <p className="text-gray-500">
          No hay ingresos registrados
          para este período.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">

      {ingresos.map((ingreso) => (
        <div
          key={ingreso.id}
          className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >

          <div>
            <p className="font-semibold text-gray-800">
              {ingreso.detalle}
            </p>

            <p className="text-sm text-gray-500">
              {ingreso.fecha}
            </p>

            <p className="text-sm text-gray-400">
              👤 {obtenerNombrePorUid(ingreso.usuarioId)}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">

            <p className="font-semibold text-green-600">
              ${" "}
              {ingreso.monto.toLocaleString(
                "es-AR"
              )}
            </p>

            

            <button
              onClick={() =>
                comenzarEdicion(
                  ingreso.id
                )
              }
              disabled={
                guardando ||
                eliminando
              }
              className="text-sm text-blue-600 hover:text-blue-800 disabled:opacity-50"
            >
              Editar
            </button>

            <button
              onClick={() =>
                borrar(
                  ingreso.id,
                  ingreso.detalle
                )
              }
              disabled={
                guardando ||
                eliminando
              }
              className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
            >
              {eliminando
                ? "Eliminando..."
                : "Eliminar"}
            </button>

          </div>

        </div>
      ))}

    </div>
  )
}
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
  <div className="grid grid-cols-1 gap-2">

    {ingresos.map((ingreso) => (
      <div
        key={ingreso.id}
        className="bg-white border border-gray-200 rounded-lg px-3 py-2 transition"
      >

        <div className="flex items-center justify-between gap-2">

          {/* Información */}
          <div className="flex items-center gap-2 min-w-0 flex-1">

            <div className="min-w-0">

              <h3 className="font-semibold text-sm sm:text-base text-gray-800 truncate ">
                {ingreso.detalle}  
              </h3>

              {/* Monto */}
            <p className="shrink-0 text-sm sm:text-base font-bold text-green-600">
              ${ingreso.monto.toLocaleString("es-AR")}
            </p>

              <p className="text-sm text-gray-500">
                {ingreso.fecha}
              </p>

              <p className="text-xs sm:text-sm text-gray-400">
                👤 {obtenerNombrePorUid(ingreso.usuarioId)}
              </p>

            </div>

            

          </div>

          {/* Acciones */}
          <div className="flex shrink-0 gap-1">

            {/* Editar */}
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
              className="px-2 py-1.5 rounded-md bg-blue-100 hover:bg-blue-200 text-blue-800 text-[10px] sm:text-xs font-medium transition disabled:opacity-50"
            >
              Editar
            </button>

            {/* Eliminar */}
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
              className="px-2 py-1.5 rounded-md bg-red-100 hover:bg-red-200 text-red-800 text-[10px] sm:text-xs font-medium transition disabled:opacity-50"
            >
              {eliminando
                ? "Eliminando..."
                : "Eliminar"}
            </button>

          </div>

        </div>

      </div>
    ))}

  </div>
)
}
import type { GastoMedicamento } from "../../types/gastos"
import { useMedicamentosStore } from "../../store/medicamentosStore"
import { obtenerNombrePorUid } from "../../fnFirebase/helperUsuarios"

type Props = {
  gastos: GastoMedicamento[]
  comenzarEditar: (id: string) => void
  guardando: boolean
  eliminando: boolean
}

export default function MedicamentosItems({
  gastos,
  comenzarEditar,
  guardando,
  eliminando,
}: Props) {
  const eliminarGastoMedicamento =
    useMedicamentosStore(
      (state) => state.eliminarGastoMedicamento
    )

  return (
    <div className="grid grid-cols-1 gap-2">
      {gastos.map((gasto) => (
        <div
          key={gasto.id}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 transition"
        >
          <h3 className="font-semibold text-center text-l sm:text-base text-gray-800 mr-2 uppercase truncate">
                  {gasto.detalle}
                </h3>
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 min-w-0">
                <p className="text-xs sm:text-sm text-gray-500 shrink-0">
                  {new Date(
                    `${gasto.fecha}T00:00:00`
                  ).toLocaleDateString("es-AR")}
                </p>

              </div>

                <div className="flex">

                

              <p className=" text-l sm:text-base font-bold text-orange-600">
                  ${gasto.monto.toLocaleString("es-AR")}
                </p>

              </div>


              <p className="text-sm text-gray-400 uppercase">
                👤 {obtenerNombrePorUid(gasto.usuarioId)}
              </p>
            </div>

            <div className="flex shrink-0 gap-1">
              <button
                onClick={() =>
                  comenzarEditar(gasto.id)
                }
                disabled={
                  guardando ||
                  eliminando
                }
                className="px-2 py-1.5 rounded-md bg-blue-100 hover:bg-blue-200 text-blue-800 text-[10px] sm:text-xs font-medium transition disabled:opacity-50"
              >
                EDITAR
              </button>

              <button
                onClick={() => {
                  const confirmar =
                    window.confirm(
                      `¿Querés eliminar el gasto "${gasto.detalle}"?`
                    )

                  if (confirmar) {
                    eliminarGastoMedicamento(
                      gasto.id
                    )
                  }
                }}
                disabled={
                  guardando ||
                  eliminando
                }
                className="px-2 py-1.5 rounded-md bg-red-100 hover:bg-red-200 text-red-800 text-[10px] sm:text-xs font-medium transition disabled:opacity-50"
              >
                {eliminando
                  ? "Eliminando..."
                  : "ELIMINAR"}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
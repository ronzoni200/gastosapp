import { useAlimentosStore } from "../../store/alimentosStore"

import type { GastoAlimento } from "../../types/gastos"
import { obtenerNombrePorUid } from "../../fnFirebase/helperUsuarios"

type Props = {
  gastos: GastoAlimento[]
  comenzarEditar: (id: string) => void
  guardando: boolean
  eliminando: boolean
}

export default function AlimentosItems({
  gastos,
  comenzarEditar,
  guardando,
  eliminando,
}: Props) {
  const eliminarGastoAlimento =
    useAlimentosStore(
      (state) =>
        state.eliminarGastoAlimento
    )

  return (
    <div className="grid grid-cols-1 gap-2">

      {gastos.map((gasto) => (
        <div
          key={gasto.id}
          className="rounded-lg border border-gray-200 px-3 py-2.5 transition  bg-green-100"
        >

            <h3 className="font-semibold text-center text-l sm:text-base text-gray-800 mr-2 uppercase truncate">
              {gasto.detalle}
            </h3>
          <div className="flex items-center justify-between gap-2">

            <div className="min-w-0 flex-1">
              <div className="flex min-w-0 flex-col">

                <p className="text-xs sm:text-sm text-gray-500 shrink-0">
                  {new Date(
                    `${gasto.fecha}T00:00:00`
                  ).toLocaleDateString(
                    "es-AR"
                  )}
                </p>

                

                <div className="flex">
                      

                        <p className=" text-l sm:text-base font-bold text-orange-600">
                      $
                      {gasto.monto.toLocaleString(
                        "es-AR"
                      )}
                    </p>
                </div>

                <p className="text-sm text-gray-400 uppercase">
                👤 {obtenerNombrePorUid(gasto.usuarioId)}
              </p>
              </div>

             

            </div>

            <div className="flex shrink-0 gap-1">

              <button
                onClick={() =>
                  comenzarEditar(
                    gasto.id
                  )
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
                onClick={async () => {
                  const confirmar =
                    window.confirm(
                      `¿Querés eliminar "${gasto.detalle}"?`
                    )

                  if (!confirmar) return

                  try {
                    await eliminarGastoAlimento(
                      gasto.id
                    )
                  } catch (error) {
                    console.error(
                      "Error al eliminar el gasto:",
                      error
                    )

                    alert(
                      "No se pudo eliminar el gasto"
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
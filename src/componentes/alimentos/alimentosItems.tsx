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
        className={`${
          gasto.usuarioId === "7OrWMf2O81Pb7f0c0PJHnADawhG2"
            ? "bg-pink-500 border-pink-600"
            : gasto.usuarioId === "FTmaoibGWKeTk90fd6yv3w8x6r93"
              ? "bg-blue-800 border-blue-900"
              : "bg-white border-gray-200"
        } rounded-lg border px-3 py-2.5 transition`}
      >
        <h3 className="mr-2 truncate text-center text-base font-semibold uppercase text-white">
          {gasto.detalle}
        </h3>

        <div className="flex items-center justify-between gap-2">
          {/* Información del gasto */}
          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 flex-col">
              <p className="shrink-0 text-xs text-white/80 sm:text-sm">
                {new Date(
                  `${gasto.fecha}T00:00:00`
                ).toLocaleDateString("es-AR")}
              </p>

              <p className="text-base font-bold text-white">
                ${gasto.monto.toLocaleString("es-AR")}
              </p>

              <p className="text-sm uppercase text-white/80">
                👤 {obtenerNombrePorUid(gasto.usuarioId)}
              </p>
            </div>
          </div>

          {/* Acciones */}
          <div className="flex shrink-0 gap-1">
            <button
              onClick={() => comenzarEditar(gasto.id)}
              disabled={guardando || eliminando}
              className="rounded-md bg-blue-100 px-2 py-1.5 text-[10px] font-medium text-blue-800 transition hover:bg-blue-200 disabled:opacity-50 sm:text-xs"
            >
              EDITAR
            </button>

            <button
              onClick={async () => {
                const confirmar = window.confirm(
                  `¿Querés eliminar "${gasto.detalle}"?`
                )

                if (!confirmar) return

                try {
                  await eliminarGastoAlimento(gasto.id)
                } catch (error) {
                  console.error(
                    "Error al eliminar el gasto:",
                    error
                  )

                  alert("No se pudo eliminar el gasto")
                }
              }}
              disabled={guardando || eliminando}
              className="rounded-md bg-red-100 px-2 py-1.5 text-[10px] font-medium text-red-800 transition hover:bg-red-200 disabled:opacity-50 sm:text-xs"
            >
              {eliminando ? "Eliminando..." : "ELIMINAR"}
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
)

}
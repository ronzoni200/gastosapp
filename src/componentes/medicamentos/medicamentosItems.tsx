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
        className={`rounded-lg border px-3 py-2.5 transition ${
          gasto.usuarioId === "7OrWMf2O81Pb7f0c0PJHnADawhG2"
            ? "bg-pink-500 border-pink-600"
            : gasto.usuarioId === "FTmaoibGWKeTk90fd6yv3w8x6r93"
              ? "bg-blue-800 border-blue-900"
              : "bg-white border-gray-200"
        }`}
      >
        <h3
          className={`font-semibold text-center text-l sm:text-base mr-2 uppercase truncate ${
            gasto.usuarioId === "7OrWMf2O81Pb7f0c0PJHnADawhG2" ||
            gasto.usuarioId === "FTmaoibGWKeTk90fd6yv3w8x6r93"
              ? "text-white"
              : "text-gray-800"
          }`}
        >
          {gasto.detalle}
        </h3>

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 min-w-0">
              <p
                className={`text-xs sm:text-sm shrink-0 ${
                  gasto.usuarioId === "7OrWMf2O81Pb7f0c0PJHnADawhG2" ||
                  gasto.usuarioId === "FTmaoibGWKeTk90fd6yv3w8x6r93"
                    ? "text-white/80"
                    : "text-gray-500"
                }`}
              >
                {new Date(
                  `${gasto.fecha}T00:00:00`
                ).toLocaleDateString("es-AR")}
              </p>
            </div>

            <div className="flex">
              <p
                className={`text-l sm:text-base font-bold ${
                  gasto.usuarioId === "7OrWMf2O81Pb7f0c0PJHnADawhG2" ||
                  gasto.usuarioId === "FTmaoibGWKeTk90fd6yv3w8x6r93"
                    ? "text-white"
                    : "text-orange-600"
                }`}
              >
                ${gasto.monto.toLocaleString("es-AR")}
              </p>
            </div>

            <p
              className={`text-sm uppercase ${
                gasto.usuarioId === "7OrWMf2O81Pb7f0c0PJHnADawhG2" ||
                gasto.usuarioId === "FTmaoibGWKeTk90fd6yv3w8x6r93"
                  ? "text-white/80"
                  : "text-gray-400"
              }`}
            >
              👤 {obtenerNombrePorUid(gasto.usuarioId)}
            </p>
          </div>

          <div className="flex shrink-0 gap-1">
            <button
              onClick={() => comenzarEditar(gasto.id)}
              disabled={guardando || eliminando}
              className="px-2 py-1.5 rounded-md bg-blue-100 hover:bg-blue-200 text-blue-800 text-[10px] sm:text-xs font-medium transition disabled:opacity-50"
            >
              EDITAR
            </button>

            <button
              onClick={() => {
                const confirmar = window.confirm(
                  `¿Querés eliminar el gasto "${gasto.detalle}"?`
                );

                if (confirmar) {
                  eliminarGastoMedicamento(gasto.id);
                }
              }}
              disabled={guardando || eliminando}
              className="px-2 py-1.5 rounded-md bg-red-100 hover:bg-red-200 text-red-800 text-[10px] sm:text-xs font-medium transition disabled:opacity-50"
            >
              {eliminando ? "Eliminando..." : "ELIMINAR"}
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
);
}
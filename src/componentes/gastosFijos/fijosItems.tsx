import { usePeriodoStore } from "../../store/periodoStore"
import { ordenarPorFechaDesc } from "../../utils/ordenar"
import { useGastosStore } from "../../store/gastosStore"

type Props = {
  comenzarEditar: (id: string) => void
}

export default function FijosItems({
  comenzarEditar,
}: Props) {
  const {
    gastosFijos,
    cambiarEstadoGastoFijo,
    eliminarGastoFijo,
  } = useGastosStore()

  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  const gastosDelPeriodo = ordenarPorFechaDesc(
    gastosFijos.filter(
      (gasto) =>
        gasto.periodo === periodoSeleccionado
    )
  )

  return (
    <div className="grid grid-cols-1 gap-2">
      {gastosDelPeriodo.map((gasto) => {
        const pagado = gasto.pagado

        return (
          <div
            key={gasto.id}
            className={`rounded-lg border px-3 py-2 transition ${
              pagado
                ? "bg-green-300 border-green-800"
                : "bg-white border-gray-200"
            }`}
          >

            <h3 className="font-semibold text-center text-sm sm:text-base text-gray-800 truncate uppercase">
                    {gasto.nombre}
                  </h3>

            <div className="flex items-center justify-between gap-2">

              {/* Información */}
              <div className="flex items-center gap-2 min-w-0 flex-1">

                <div className="min-w-0">
                  

                  <p className="text-sm sm:text-base font-bold text-gray-900">
                    ${gasto.monto.toLocaleString("es-AR")}
                  </p>
                <span
                  className={`shrink-0 text-[10px] sm:text-xs font-semibold px-2 py-1 rounded-full ${
                    pagado
                      ? "bg-green-200 text-green-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {pagado
                    ? "Pagado"
                    : "Pendiente"}
                </span>
                </div>

              </div>

              {/* Acciones */}
              <div className="flex shrink-0 gap-1">

                {/* Cambiar estado */}
                <button
                  onClick={() =>
                    cambiarEstadoGastoFijo(
                      gasto.id,
                      !pagado
                    )
                  }
                  className={`px-2 py-1.5 rounded-md text-[10px] sm:text-xs font-medium transition uppercase ${
                    pagado
                      ? "bg-yellow-100 hover:bg-yellow-200 text-yellow-800"
                      : "bg-green-100 hover:bg-green-200 text-green-800"
                  }`}
                >
                  {pagado
                    ? "Pend."
                    : "Pagado"}
                </button>

                {/* Editar */}
                <button
                  onClick={() =>
                    comenzarEditar(gasto.id)
                  }
                  className="px-2 py-1.5 rounded-md bg-blue-100 hover:bg-blue-200 text-blue-800 text-[10px] sm:text-xs font-medium transition uppercase"
                >
                  Editar
                </button>

                {/* Eliminar */}
                <button
                  onClick={() => {
                    const confirmar =
                      window.confirm(
                        `¿Querés eliminar "${gasto.nombre}"?`
                      )

                    if (confirmar) {
                      eliminarGastoFijo(
                        gasto.id
                      )
                    }
                  }}
                  className="px-2 py-1.5 rounded-md bg-red-100 hover:bg-red-200 text-red-800 text-[10px] sm:text-xs font-medium transition uppercase"
                >
                  Eliminar
                </button>

              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
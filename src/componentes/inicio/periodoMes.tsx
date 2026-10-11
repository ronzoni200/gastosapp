import { usePeriodoStore } from "../../store/periodoStore"

export default function PeriodoMes() {

  const cambiarPeriodo = usePeriodoStore(
    (state) => state.cambiarPeriodo
  )

  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  const [anio, mes] = periodoSeleccionado.split("-").map(Number)

  const nombreMes = new Date(anio, mes - 1, 1).toLocaleDateString("es-AR", { month: "long", })

  const cambiarMes = (cantidad: number) => {
    const fecha = new Date(anio, mes - 1 + cantidad, 1)
    const nuevoAnio = fecha.getFullYear()
    const nuevoMes = String(fecha.getMonth() + 1).padStart(2, "0")
    cambiarPeriodo(
      `${nuevoAnio}-${nuevoMes}`
    )
  }

  
return (
  <>
    <div className="mb-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold uppercase text-center tracking-tight text-green-400 font-[Montserrat]">
        Gestión del dinero
      </h1>
    </div>

    {/* Selector de período */}

    <div className="mb-8 flex items-center justify-center gap-3 border border-[#fffffff] rounded p-2 *:shadow-sm bg-[#171A21]">

      <button
        onClick={() => cambiarMes(-1)}
        className="w-12 h-12 "
      >
        <img src="/izquierda.svg" alt="anterior" />
      </button>

      <div className="min-w-[160px] text-center">
        <p className="text-xl font-bold text-white">
          MES
        </p>

        <p className="text-lg font-semibold text-gray-100 uppercase">
          {nombreMes} {anio}
        </p>
      </div>

      <button
        onClick={() => cambiarMes(1)}
        className="w-12 h-12"
      >
        <img src="/derecha.svg" alt="siguiente" />
      </button>

    </div>
  </>
)
}
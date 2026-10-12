

type GraficoPanelProp = {
  totalFijos: number
  totalAlimentos: number
  totalCombustible: number
  totalMedicamentos: number
  totalOtros: number
  formatoMonto: (monto: number) => string
}

const colores = [
  "#14B8A6",
  "#8B5CF6",
  "#F59E0B",
  "#F87171",
  "#60A5FA",
]

export default function GraficoPanel({
  totalFijos,
  totalAlimentos,
  totalCombustible,
  totalMedicamentos,
  totalOtros,
  formatoMonto,
}: GraficoPanelProp) {
  const categorias = [
    { nombre: "Mensuales", monto: totalFijos },
    { nombre: "Alimentos", monto: totalAlimentos },
    { nombre: "Combustible", monto: totalCombustible },
    { nombre: "Medicamentos", monto: totalMedicamentos },
    { nombre: "Otros", monto: totalOtros },
  ]

  const totalGastos = categorias.reduce(
    (total, categoria) => total + categoria.monto,
    0
  )

  // Solo se muestran importes positivos en la torta.
  const categoriasPositivas = categorias.filter(
    (categoria) => categoria.monto > 0
  )

  const radio = 70
  const circunferencia = 2 * Math.PI * radio

  let desplazamiento = 0

  const segmentos = categoriasPositivas.map((categoria) => {
    const porcentaje =
      totalGastos > 0 ? categoria.monto / totalGastos : 0

    const longitud = porcentaje * circunferencia

    const segmento = {
      ...categoria,
      porcentaje: porcentaje * 100,
      longitud,
      desplazamiento,
    }

    desplazamiento += longitud

    return segmento
  })

  return (
    <section className="my-6 rounded-xl border border-[#30343B] bg-[#171A21] p-4 shadow-sm">
      <h2 className="mb-1 text-center text-lg font-bold text-white">
        Distribución de gastos
      </h2>

      {totalGastos <= 0 ? (
        <p className="py-8 text-center text-sm text-gray-400">
          No hay gastos para mostrar en este período.
        </p>
      ) : (
        <>
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
            {/* Gráfico de torta */}
            <div className="w-full max-w-[220px] shrink-0">
              <svg
                viewBox="0 0 180 180"
                className="h-auto w-full"
                role="img"
                aria-label="Gráfico de distribución de gastos por categoría"
              >
                <circle
                  cx="90"
                  cy="90"
                  r={radio}
                  fill="none"
                  stroke="#30343B"
                  strokeWidth="32"
                />

                {segmentos.map((segmento) => (
                  <circle
                    key={segmento.nombre}
                    cx="90"
                    cy="90"
                    r={radio}
                    fill="none"
                    stroke={
                      colores[
                        categorias.findIndex(
                          (categoria) =>
                            categoria.nombre === segmento.nombre
                        )
                      ]
                    }
                    strokeWidth="32"
                    strokeDasharray={`${segmento.longitud} ${circunferencia - segmento.longitud}`}
                    strokeDashoffset={-segmento.desplazamiento}
                    transform="rotate(-90 90 90)"
                    className="transition-all duration-500"
                  >
                    <title>
                      {segmento.nombre}:{" "}
                      {segmento.porcentaje.toLocaleString("es-AR", {
                        maximumFractionDigits: 1,
                      })}
                      %
                    </title>
                  </circle>
                ))}

                <text
                  x="90"
                  y="85"
                  textAnchor="middle"
                  fill="#9CA3AF"
                  fontSize="10"
                >
                  TOTAL
                </text>

                <text
                  x="90"
                  y="101"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="bold"
                >
                  {formatoMonto(totalGastos)}
                </text>
              </svg>
            </div>

            {/* Referencias y valores */}
            <div className="w-full min-w-0 flex-1 space-y-3">
              {segmentos.map((segmento) => {
                const indice = categorias.findIndex(
                  (categoria) =>
                    categoria.nombre === segmento.nombre
                )

                return (
                  <div key={segmento.nombre} className="border p-1 rounded">
                    <div className="mb-1 flex items-center justify-between gap-3 text-sm">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-3 w-3 shrink-0 rounded-sm"
                          style={{ backgroundColor: colores[indice] }}
                        />

                        <span className="truncate uppercase text-gray-200">
                          {segmento.nombre}
                        </span>
                      </div>

                      <span className="shrink-0 text-right font-medium text-white">
                        {segmento.porcentaje.toLocaleString("es-AR", {
                          maximumFractionDigits: 1,
                        })}
                        %
                      </span>
                    </div>

                    <p className="pl-5 text-sm text-gray-400">
                      {formatoMonto(segmento.monto)}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </>
      )}
    </section>
  )
}


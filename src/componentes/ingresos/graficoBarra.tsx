
type GraficoBarraProp={
    porcentajeGus:number,
    totalGus:number
    porcentajeTefy:number
    totalTefy:number
}

export default function GraficoBarra({porcentajeGus, totalGus, porcentajeTefy, totalTefy}:GraficoBarraProp){
    

    return(
        
<div className="my-6 rounded-xl bg-gray-800 p-4">
  <h2 className="mb-4 text-lg font-bold text-white">
    Aportes por usuario
  </h2>

  {/* Detalle de los aportes */}
  <div className="mb-3 flex flex-col gap-2 text-sm text-white sm:flex-row sm:justify-between">
    <div className="flex items-center gap-2">
      <span className="h-3 w-3 rounded-sm bg-blue-800" />
      <span>Gus</span>
      <span className="text-gray-300">
        {porcentajeGus.toLocaleString("es-AR", {
          maximumFractionDigits: 1,
        })}%
      </span>
      <span className="text-gray-300">
        ${totalGus.toLocaleString("es-AR")}
      </span>
    </div>

    <div className="flex items-center gap-2">
      <span className="h-3 w-3 rounded-sm bg-pink-500" />
      <span>Tefy</span>
      <span className="text-gray-300">
        {porcentajeTefy.toLocaleString("es-AR", {
          maximumFractionDigits: 1,
        })}%
      </span>
      <span className="text-gray-300">
        ${totalTefy.toLocaleString("es-AR")}
      </span>
    </div>
  </div>

  {/* Barra única con los dos aportes */}
  <div
    className="flex h-5 w-full overflow-hidden rounded-full bg-gray-600"
    role="img"
    aria-label={`Aportes: Gus ${porcentajeGus.toFixed(1)}%, Tefy ${porcentajeTefy.toFixed(1)}%`}
  >
    <div
      className="h-full bg-blue-800 transition-all duration-500"
      style={{ width: `${Math.min(100, Math.max(0, porcentajeGus))}%` }}
    />

    <div
      className="h-full bg-pink-500 transition-all duration-500"
      style={{ width: `${Math.min(100, Math.max(0, porcentajeTefy))}%` }}
    />
  </div>
</div>

    )
}
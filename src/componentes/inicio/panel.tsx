
type PanelProps = {
  formatoMonto: (monto: number) => string
  totalIngresos: number
  disponible: number
  totalGastos: number
  totalPendiente: number
}


export default function Panerl({ formatoMonto, totalIngresos,  disponible, totalGastos, totalPendiente }: PanelProps){

    
    return(
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8 text-center border rounded-md p-1 bg-gray-700 shadow-sm">
          
          <div className="bg-blue-200 border border-gray-200 rounded-xl p-4 uppercase shadow-sm">
            <p className="text-l sm:text-sm text-black font-bold uppercase">
              Ingresos
            </p>

            <p className="text-lg sm:text-xl font-bold text-gray-800 mt-1 text-center">
              {formatoMonto(totalIngresos)}
            </p>
          </div>

          <div className="bg-amber-300 border border-gray-200 rounded-xl p-4 shadow-sm">
            <p className="text-l sm:text-sm text-black font-bold uppercase">
              Disponible
            </p>

            <p className="text-lg sm:text-xl font-bold text-gray-800 mt-1 text-center">
              {formatoMonto(disponible)}
            </p>
          </div>

          <div className="bg-orange-200 border border-gray-200 rounded-xl p-4 shadow-sm">
            <p className="text-l sm:text-sm text-black font-bold uppercase">
              Gastos del mes
            </p>

            <p className="text-lg sm:text-xl font-bold text-gray-800 mt-1 text-center">
              {formatoMonto(totalGastos)}
            </p>
          </div>

          <div className="bg-fuchsia-200 border border-gray-200 rounded-xl p-4 shadow-sm">
            <p className="text-l sm:text-sm  text-black font-bold uppercase">
              Pendientes del mes
            </p>

            <p className="text-lg sm:text-xl font-bold text-gray-800 mt-1 text-center">
              {formatoMonto(totalPendiente)}
            </p>
          </div>

        </div>
    )
}
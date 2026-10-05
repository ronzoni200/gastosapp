type Props = {
  monto: string
  detalle: string
  fecha: string
  editandoId: string | null
  guardando: boolean

  setMonto: (valor: string) => void
  setDetalle: (valor: string) => void
  setFecha: (valor: string) => void
  setMostrarFormulario: (mostrar: boolean) => void

  guardar: () => void
  cancelar: () => void
}

export default function FormuIngresos({
  monto,
  detalle,
  fecha,
  editandoId,
  guardando,
  setMonto,
  setDetalle,
  setFecha,
  guardar,
  cancelar,
  setMostrarFormulario
}: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6 shadow-sm">

      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        {editandoId
          ? "Editar ingreso"
          : "Nuevo ingreso"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Monto
          </label>

          <input
            type="number"
            inputMode="numeric"
            value={monto}
            onChange={(e) =>
              setMonto(e.target.value)
            }
            placeholder="Ej: 250000"
            disabled={guardando}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Fecha
          </label>

          <input
            type="date"
            value={fecha}
            onChange={(e) =>
              setFecha(e.target.value)
            }
            disabled={guardando}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-400"
          />
        </div>

      </div>

      <div className="mt-4">
        <label className="block text-sm text-gray-600 mb-1">
          Detalle
        </label>

        <input
          type="text"
          value={detalle}
          onChange={(e) =>
            setDetalle(e.target.value)
          }
          placeholder="Ej: Sueldo"
          disabled={guardando}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-400"
        />
      </div>

      <div className="flex gap-2 mt-4">

        <button
          onClick={guardar}
          disabled={guardando}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {guardando
            ? "Guardando..."
            : editandoId
            ? "Guardar cambios"
            : "Agregar ingreso"}
        </button>

        <button
            onClick={() => setMostrarFormulario(false)}
            disabled={guardando}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50"
          >
            Cancelar
          </button>

        {editandoId && (
          <button
            onClick={cancelar}
            disabled={guardando}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50"
          >
            Cancelar
          </button>
        )}

      </div>

    </div>
  )
}
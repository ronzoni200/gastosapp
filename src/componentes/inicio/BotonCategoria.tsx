
type BotonCategoriaProps = {
  titulo: string
  icono: string
  total: number
  formatoMonto: (monto: number) => string
  onClick: () => void
}

export default function BotonCategoria({
  titulo,
  icono,
  total,
  formatoMonto,
  onClick,
}: BotonCategoriaProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-[calc(50%-6px)] sm:w-auto min-w-[145px] bg-white border border-gray-200 rounded-xl px-4 py-4 text-center shadow-sm hover:shadow-md hover:border-blue-300 transition"
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="text-2xl">{icono}</span>

        <span className="text-sm font-bold text-gray-700">
          {formatoMonto(total)}
        </span>
      </div>

      <h2 className="text-base font-semibold text-gray-800 uppercase">
        {titulo}
      </h2>
    </button>
  )
}
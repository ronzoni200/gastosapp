type BtnAgregarGastoProps = {
  onClick: () => void
}

export default function BtnAgregarGasto({ onClick,}: BtnAgregarGastoProps) {
  
  return (
    <button
      onClick={onClick}
      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-3 rounded-lg transition"
    >
      + Agregar gasto
    </button>
  )
}
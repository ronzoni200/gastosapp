
import type { Dispatch, SetStateAction } from "react"
import type { Pantalla } from "../types/gastos"

type Props = {
  setPantalla: Dispatch<SetStateAction<Pantalla>>
}

export default function BtnVolver({
  setPantalla,
}: Props) {
  return (
    <button
      onClick={() => setPantalla("inicio")}
      className="m-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium text-gray-800"
    >
      ← Volver
    </button>
  )
}
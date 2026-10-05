import { useEffect, useState } from "react"

import { useCombustibleStore } from "../../store/combustibleStore"
import { useAuthStore } from "../../store/authStore"

export default function FormuCombustible() {
  const {
    gastosCombustible,
    editandoId,
    agregarGastoCombustible,
    editarGastoCombustible,
    cancelarEdicion,
    guardando,
  } = useCombustibleStore()

  const usuario = useAuthStore(
    (state) => state.usuario
  )

  const [monto, setMonto] = useState("")
  const [tipo, setTipo] = useState<"NAFTA" | "GNC">(
    "NAFTA"
  )
  const [fecha, setFecha] = useState("")

  useEffect(() => {
    if (!editandoId) {
      limpiarCampos()
      return
    }

    const gasto = gastosCombustible.find(
      (gasto) => gasto.id === editandoId
    )

    if (gasto) {
      setMonto(String(gasto.monto))
      setTipo(gasto.tipo)
      setFecha(gasto.fecha)
    }
  }, [editandoId, gastosCombustible])

  const limpiarCampos = () => {
    setMonto("")
    setTipo("NAFTA")
    setFecha("")
  }

  const obtenerPeriodo = (fecha: string) => {
    const [anio, mes] = fecha.split("-")

    return `${anio}-${mes}`
  }

  const guardarGasto = async () => {
    if (!monto || !fecha) {
      alert("Completá todos los campos")
      return
    }

    if (!usuario) {
      alert("No hay un usuario conectado")
      return
    }

    const gasto = {
      monto: Number(monto),
      tipo,
      fecha,
      periodo: obtenerPeriodo(fecha),
      usuarioId: usuario.uid,
    }

    try {
      if (editandoId) {
        await editarGastoCombustible(
          editandoId,
          gasto
        )
      } else {
        await agregarGastoCombustible(gasto)
      }

      limpiarCampos()
      cancelarEdicion()
    } catch (error) {
      console.error(
        "Error al guardar el gasto:",
        error
      )

      alert(
        "No se pudo guardar el gasto"
      )
    }
  }

  const limpiarFormulario = () => {
    limpiarCampos()
    cancelarEdicion()
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        {editandoId
          ? "Editar gasto de combustible"
          : "Nuevo gasto de combustible"}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monto
          </label>

          <input
            type="number"
            inputMode="numeric"
            value={monto}
            onChange={(e) =>
              setMonto(e.target.value)
            }
            placeholder="Ej: 25000"
            min="0"
            disabled={guardando}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tipo
          </label>

          <select
            value={tipo}
            onChange={(e) =>
              setTipo(
                e.target.value as
                  | "GNC"
                  | "NAFTA"
              )
            }
            disabled={guardando}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          >
            <option value="NAFTA">
              GNC
            </option>

            <option value="GNC">
              NAFTA
            </option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha
          </label>

          <input
            type="date"
            value={fecha}
            onChange={(e) =>
              setFecha(e.target.value)
            }
            disabled={guardando}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-5">
        <button
          onClick={guardarGasto}
          disabled={guardando}
          className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {guardando
            ? "Guardando..."
            : editandoId
              ? "Guardar cambios"
              : "Agregar"}
        </button>

        <button
          onClick={limpiarFormulario}
          disabled={guardando}
          className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-5 py-2.5 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancelar
        </button>
      </div>
    </div>
  )
}
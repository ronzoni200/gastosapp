import { useEffect, useState } from "react"
import { useGastosStore } from "../../store/gastosStore"
import { usePeriodoStore } from "../../store/periodoStore"
import { useAuthStore } from "../../store/authStore"

export default function FormuGastoFijo() {
  const {
    gastosFijos,
    editandoId,
    agregarGastoFijo,
    editarGastoFijo,
    cancelarEdicion,
  } = useGastosStore()

  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  const usuario = useAuthStore(
    (state) => state.usuario
  )

  const [nombre, setNombre] = useState("")
  const [monto, setMonto] = useState("")

  useEffect(() => {
    if (!editandoId) {
      limpiarCampos()
      return
    }

    const gasto = gastosFijos.find(
      (gasto) => gasto.id === editandoId
    )

    if (gasto) {
      setNombre(gasto.nombre)
      setMonto(String(gasto.monto))
    }
  }, [editandoId, gastosFijos])

  const limpiarCampos = () => {
    setNombre("")
    setMonto("")
  }

  const guardarGasto = async () => {
    if (!nombre.trim() || !monto) {
      alert("Completá todos los campos")
      return
    }

    if (!usuario) {
      alert("No hay un usuario autenticado")
      return
    }

    const fecha = `${periodoSeleccionado}-01`

    try {
      if (editandoId) {
        const gastoExistente = gastosFijos.find(
          (gasto) => gasto.id === editandoId
        )

        if (!gastoExistente) {
          return
        }

        await editarGastoFijo(editandoId, {
          ...gastoExistente,
          nombre: nombre.trim(),
          monto: Number(monto),
        })
      } else {
        await agregarGastoFijo({
          nombre: nombre.trim(),
          monto: Number(monto),
          fecha,
          periodo: periodoSeleccionado,
          usuarioId: usuario.uid,
          pagado: false,
        })
      }

      limpiarCampos()
      cancelarEdicion()
    } catch (error) {
      console.error(
        "Error al guardar el gasto:",
        error
      )

      alert("No se pudo guardar el gasto")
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
          ? "Editar gasto fijo"
          : "Nuevo gasto fijo"}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* Nombre */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre
          </label>

          <input
            type="text"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
            placeholder="Ej: Internet"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Monto */}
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
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-5">
        <button
          onClick={guardarGasto}
          className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg transition"
        >
          {editandoId
            ? "Guardar cambios"
            : "Agregar"}
        </button>

        <button
          onClick={limpiarFormulario}
          className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-5 py-2.5 rounded-lg transition"
        >
          Cancelar
        </button>
      </div>
    </div>
  )
}
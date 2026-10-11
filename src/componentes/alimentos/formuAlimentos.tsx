import { useEffect, useState } from "react"
import { useAuthStore } from "../../store/authStore"
import { useAlimentosStore } from "../../store/alimentosStore"

export default function FormuAlimentos() {
  const {
    gastosAlimentos,
    editandoId,
    guardando,
    agregarGastoAlimento,
    editarGastoAlimento,
    cancelarEdicion,
  } = useAlimentosStore()
const usuario = useAuthStore((state) => state.usuario)
  const [monto, setMonto] = useState("")
  const [detalle, setDetalle] = useState("")
  const [fecha, setFecha] = useState("")

  useEffect(() => {
    if (!editandoId) {
      limpiarCampos()
      return
    }

    const gasto = gastosAlimentos.find(
      (gasto) => gasto.id === editandoId
    )

    if (gasto) {
      setMonto(String(gasto.monto))
      setDetalle(gasto.detalle)
      setFecha(gasto.fecha)
    }
  }, [editandoId, gastosAlimentos])

  const limpiarCampos = () => {
    setMonto("")
    setDetalle("")
    setFecha("")
  }

  const obtenerPeriodo = (
    fecha: string
  ) => {
    const [anio, mes] =
      fecha.split("-")

    return `${anio}-${mes}`
  }

  const guardarGasto = async () => {
    if (
      !monto ||
      !detalle.trim() ||
      !fecha
    ) {
      alert("Completá todos los campos")
      return
    }

     if (!usuario) {
    alert("No hay un usuario conectado")
    return
  }

  const gasto = {
    monto: Number(monto),
    detalle: detalle.trim(),
    fecha,
    periodo: obtenerPeriodo(fecha),
    usuarioId: usuario.uid,
  }

    try {
      if (editandoId) {
        await editarGastoAlimento(
          editandoId,
          gasto
        )
      } else {
        await agregarGastoAlimento(
          gasto
        )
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
          ? "Editar gasto de alimentos"
          : "Nuevo gasto de alimentos"}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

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
            disabled={guardando}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
        </div>

       

        {/* Detalle */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Detalle
          </label>

          <input
            type="text"            
            value={detalle}
            onChange={(e) =>
              setDetalle(e.target.value)
            }
            placeholder="Ej: Supermercado"
            disabled={guardando}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
        </div>

         {/* Fecha */}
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
          className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-5 py-2.5 rounded-lg transition disabled:opacity-50"
        >
          Cancelar
        </button>

      </div>

    </div>
  )
}
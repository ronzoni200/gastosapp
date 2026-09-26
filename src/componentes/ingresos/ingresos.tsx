import { useEffect, useState } from "react"

import { useIngresosStore } from "../../store/ingresosStore"
import { useAuthStore } from "../../store/authStore"
import { usePeriodoStore } from "../../store/periodoStore"

import FormuIngresos from "./formuIngresos"
import IngresosItems from "./ingresosItems"

export default function Ingresos() {
  const usuario = useAuthStore(
    (state) => state.usuario
  )

  const periodoSeleccionado =
    usePeriodoStore(
      (state) => state.periodoSeleccionado
    )

  const {
    ingresos,
    cargando,
    guardando,
    eliminando,
    cargarIngresos,
    agregarIngreso,
    editarIngreso,
    eliminarIngreso,
  } = useIngresosStore()

const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [monto, setMonto] = useState("")
  const [detalle, setDetalle] = useState("")
  const [fecha, setFecha] = useState("")
  const [editandoId, setEditandoId] =
    useState<string | null>(null)

  useEffect(() => {
    cargarIngresos()
  }, [cargarIngresos])

  const obtenerPeriodo = (
    fecha: string
  ) => {
    const [anio, mes] = fecha.split("-")

    return `${anio}-${mes}`
  }

  const limpiarFormulario = () => {
    setMonto("")
    setDetalle("")
    setFecha("")
    setEditandoId(null)
    setMostrarFormulario(false)
  }

  const guardar = async () => {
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

    const ingreso = {
      monto: Number(monto),
      detalle: detalle.trim(),
      fecha,
      periodo: obtenerPeriodo(fecha),
      usuarioId: usuario.uid,
    }

    try {
      if (editandoId) {
        await editarIngreso(
          editandoId,
          ingreso
        )
      } else {
        await agregarIngreso(ingreso)
      }

      limpiarFormulario()
    } catch (error) {
      console.error(
        "Error al guardar ingreso:",
        error
      )

      alert("No se pudo guardar el ingreso")
    }
  }

  const comenzarEdicion = (
    id: string
  ) => {
    const ingreso = ingresos.find(
      (item) => item.id === id
    )

    if (!ingreso) return

    setMonto(String(ingreso.monto))
    setDetalle(ingreso.detalle)
    setFecha(ingreso.fecha)
    setEditandoId(id)
    setMostrarFormulario(true)
  }

  const borrar = async (
    id: string,
    detalle: string
  ) => {
    const confirmar = window.confirm(
      `¿Querés eliminar "${detalle}"?`
    )

    if (!confirmar) return

    try {
      await eliminarIngreso(id)
    } catch (error) {
      console.error(
        "Error al eliminar ingreso:",
        error
      )

      alert("No se pudo eliminar el ingreso")
    }
  }

  const ingresosDelPeriodo =
    ingresos.filter(
      (ingreso) =>
        ingreso.periodo ===
        periodoSeleccionado
    )

  const totalIngresos =
    ingresosDelPeriodo.reduce(
      (total, ingreso) =>
        total + ingreso.monto,
      0
    )

  const [anio, mes] =
    periodoSeleccionado
      .split("-")
      .map(Number)

  const nombreMes = new Date(
    anio,
    mes - 1,
    1
  ).toLocaleDateString("es-AR", {
    month: "long",
  })

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-6">

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Ingresos
        </h1>

        <p className="text-gray-500 mt-1 capitalize">
          {nombreMes} {anio}
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6 shadow-sm">

        <p className="text-sm text-gray-500">
          Total de ingresos
        </p>

        <p className="text-2xl font-bold text-green-600 mt-1">
          ${" "}
          {totalIngresos.toLocaleString(
            "es-AR"
          )}
        </p>

      </div>

      {!mostrarFormulario && (
        <button
          onClick={() => setMostrarFormulario(true)}
          className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          + Agregar ingreso
        </button>
      )}

      {mostrarFormulario && (
        <FormuIngresos
          monto={monto}
          detalle={detalle}
          fecha={fecha}
          editandoId={editandoId}
          guardando={guardando}
          setMonto={setMonto}
          setDetalle={setDetalle}
          setFecha={setFecha}
          guardar={guardar}
          cancelar={limpiarFormulario}
          setMostrarFormulario={setMostrarFormulario}
        />
      )}

      <IngresosItems
        ingresos={ingresosDelPeriodo}
        cargando={cargando}
        guardando={guardando}
        eliminando={eliminando}
        comenzarEdicion={comenzarEdicion}
        borrar={borrar}
      />

    </section>
  )
}
import { useEffect, useState } from "react"

import { usePeriodoStore } from "../store/periodoStore"
import { useGastosStore } from "../store/gastosStore"
import { useIngresosStore } from "../store/ingresosStore"
import { useAlimentosStore } from "../store/alimentosStore"
import { useCombustibleStore } from "../store/combustibleStore"
import { useMedicamentosStore } from "../store/medicamentosStore"
import { useOtrosStore } from "../store/otrosStore"

type Props = {
  abrirMensuales: () => void
  abrirIngresos: () => void
  abrirAlimentos: () => void
  abrirCombustible: () => void
  abrirMedicamentos: () => void
  abrirOtros: () => void
}

export default function Inicio({
  abrirMensuales,
  abrirIngresos,
  abrirAlimentos,
  abrirCombustible,
  abrirMedicamentos,
  abrirOtros,
}: Props) {
  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )

  const cambiarPeriodo = usePeriodoStore(
    (state) => state.cambiarPeriodo
  )

  const {
    gastosFijos,
    cargarGastosFijos,
  } = useGastosStore()

  const {
    ingresos,
    cargarIngresos,
  } = useIngresosStore()

  const {
    gastosAlimentos,
    cargarGastosAlimentos,
  } = useAlimentosStore()

  const {
    gastosCombustible,
    cargarGastosCombustible,
  } = useCombustibleStore()

  const {
    gastosMedicamentos,
    cargarGastosMedicamentos,
  } = useMedicamentosStore()

  const {
    gastosOtros,
    cargarGastosOtros,
  } = useOtrosStore()

  const [cargandoResumen, setCargandoResumen] =
    useState(true)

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

  useEffect(() => {
    const cargarResumen = async () => {
      setCargandoResumen(true)

      try {
        await Promise.all([
          cargarGastosFijos(),
          cargarIngresos(),
          cargarGastosAlimentos(),
          cargarGastosCombustible(),
          cargarGastosMedicamentos(),
          cargarGastosOtros(),
        ])
      } finally {
        setCargandoResumen(false)
      }
    }

    cargarResumen()
  }, [
    cargarGastosFijos,
    cargarIngresos,
    cargarGastosAlimentos,
    cargarGastosCombustible,
    cargarGastosMedicamentos,
    cargarGastosOtros,
  ])

  const gastosFijosDelPeriodo =
    gastosFijos.filter(
      (gasto) =>
        gasto.periodo === periodoSeleccionado
    )

  const ingresosDelPeriodo =
    ingresos.filter(
      (ingreso) =>
        ingreso.periodo === periodoSeleccionado
    )

  const alimentosDelPeriodo =
    gastosAlimentos.filter(
      (gasto) =>
        gasto.periodo === periodoSeleccionado
    )

  const combustibleDelPeriodo =
    gastosCombustible.filter(
      (gasto) =>
        gasto.periodo === periodoSeleccionado
    )

  const medicamentosDelPeriodo =
    gastosMedicamentos.filter(
      (gasto) =>
        gasto.periodo === periodoSeleccionado
    )

  const otrosDelPeriodo =
    gastosOtros.filter(
      (gasto) =>
        gasto.periodo === periodoSeleccionado
    )

  const totalIngresos =
    ingresosDelPeriodo.reduce(
      (total, ingreso) =>
        total + ingreso.monto,
      0
    )

  const totalFijos =
    gastosFijosDelPeriodo.reduce(
      (total, gasto) =>
        total + gasto.monto,
      0
    )

  const totalFijosPagados =
    gastosFijosDelPeriodo
      .filter((gasto) => gasto.pagado)
      .reduce(
        (total, gasto) =>
          total + gasto.monto,
        0
      )

  const totalAlimentos =
    alimentosDelPeriodo.reduce(
      (total, gasto) =>
        total + gasto.monto,
      0
    )

  const totalCombustible =
    combustibleDelPeriodo.reduce(
      (total, gasto) =>
        total + gasto.monto,
      0
    )

  const totalMedicamentos =
    medicamentosDelPeriodo.reduce(
      (total, gasto) =>
        total + gasto.monto,
      0
    )

  const totalOtros =
    otrosDelPeriodo.reduce(
      (total, gasto) =>
        total + gasto.monto,
      0
    )

  const totalGastos =
    totalFijos +
    totalAlimentos +
    totalCombustible +
    totalMedicamentos +
    totalOtros

  const totalPendiente =
    gastosFijosDelPeriodo
      .filter((gasto) => !gasto.pagado)
      .reduce(
        (total, gasto) =>
          total + gasto.monto,
        0
      )

  const disponible =
    totalIngresos -
    totalFijosPagados -
    totalAlimentos -
    totalCombustible -
    totalMedicamentos -
    totalOtros

  const formatoMonto = (monto: number) =>
    `$${monto.toLocaleString("es-AR")}`

  const cambiarMes = (cantidad: number) => {
    const fecha = new Date(
      anio,
      mes - 1 + cantidad,
      1
    )

    const nuevoAnio =
      fecha.getFullYear()

    const nuevoMes = String(
      fecha.getMonth() + 1
    ).padStart(2, "0")

    cambiarPeriodo(
      `${nuevoAnio}-${nuevoMes}`
    )
  }

  return (
    <main className="w-full max-w-5xl mx-auto px-4 py-6">

      <div className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-gray-900 font-[Montserrat]">
          Gestión del dinero
        </h1>
      </div>

      {/* Selector de período */}

      <div className="mb-8 flex items-center justify-center gap-3 border rounded p-2 *:shadow-sm bg-slate-200">

        <button
          onClick={() => cambiarMes(-1)}
          className="w-9 h-9 rounded-lg bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-lg"
        >
          ←
        </button>

        <div className="min-w-[160px] text-center">
          <p className="text-xs text-gray-500">
            MES
          </p>

          <p className="text-lg font-semibold text-gray-800 uppercase">
            {nombreMes} {anio}
          </p>
        </div>

        <button
          onClick={() => cambiarMes(1)}
          className="w-9 h-9 rounded-lg bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-lg"
        >
          →
        </button>

      </div>

      {/* RESUMEN */}

      {cargandoResumen ? (
        <div className="mb-8 bg-white border border-gray-200 rounded-xl shadow-sm p-5 text-center text-gray-500">
          Cargando resumen...
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8 text-center border rounded-md p-1 bg-black shadow-sm">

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
      )}

      {/* CATEGORÍAS */}

      <div className="flex flex-wrap justify-center gap-3">

        {/* INGRESOS */}

        <button
          onClick={abrirIngresos}
          className="w-[calc(50%-6px)] sm:w-auto min-w-[145px] bg-green-100 border border-gray-200 rounded-xl px-4 py-4 text-center shadow-sm hover:shadow-md hover:border-green-300 transition"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">
              💵
            </span>

            <span className="text-sm font-bold text-green-700">
              {formatoMonto(totalIngresos)}
            </span>
          </div>

          <h2 className="text-base font-semibold text-gray-800 uppercase">
            Ingresos
          </h2>
        </button>

        {/* MENSUALES */}

        <button
          onClick={abrirMensuales}
          className="w-[calc(50%-6px)] sm:w-auto min-w-[145px] bg-white border border-gray-200 rounded-xl px-4 py-4 text-center shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">
              📅
            </span>

            <span className="text-sm font-bold text-gray-700">
              {formatoMonto(totalFijos)}
            </span>
          </div>

          <h2 className="text-base font-semibold text-gray-800 uppercase">
            Mensuales
          </h2>
        </button>

        {/* ALIMENTOS */}

        <button
          onClick={abrirAlimentos}
          className="w-[calc(50%-6px)] sm:w-auto min-w-[145px] bg-white border border-gray-200 rounded-xl px-4 py-4 text-center shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">
              🛒
            </span>

            <span className="text-sm font-bold text-gray-700">
              {formatoMonto(totalAlimentos)}
            </span>
          </div>

          <h2 className="text-base font-semibold text-gray-800 uppercase">
            Alimentos
          </h2>
        </button>

        {/* COMBUSTIBLE */}

        <button
          onClick={abrirCombustible}
          className="w-[calc(50%-6px)] sm:w-auto min-w-[145px] bg-white border border-gray-200 rounded-xl px-4 py-4 text-center shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">
              ⛽
            </span>

            <span className="text-sm font-bold text-gray-700">
              {formatoMonto(totalCombustible)}
            </span>
          </div>

          <h2 className="text-base font-semibold text-gray-800 uppercase">
            Combustible
          </h2>
        </button>

        {/* MEDICAMENTOS */}

        <button
          onClick={abrirMedicamentos}
          className="w-[calc(50%-6px)] sm:w-auto min-w-[145px] bg-white border border-gray-200 rounded-xl px-4 py-4 text-center shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">
              💊
            </span>

            <span className="text-sm font-bold text-gray-700">
              {formatoMonto(totalMedicamentos)}
            </span>
          </div>

          <h2 className="text-base font-semibold text-gray-800 uppercase">
            Medicamentos
          </h2>
        </button>

        {/* OTROS */}

        <button
          onClick={abrirOtros}
          className="w-[calc(50%-6px)] sm:w-auto min-w-[145px] bg-white border border-gray-200 rounded-xl px-4 py-4 text-center shadow-sm hover:shadow-md hover:border-blue-300 transition"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">
              📦
            </span>

            <span className="text-sm font-bold text-gray-700">
              {formatoMonto(totalOtros)}
            </span>
          </div>

          <h2 className="text-base font-semibold text-gray-800 uppercase">
            Otros
          </h2>
        </button>

      </div>

    </main>
  )
}
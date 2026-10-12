import { useEffect, useState } from "react"
import { usePeriodoStore } from "../../store/periodoStore"
import { useGastosStore } from "../../store/gastosStore"
import { useIngresosStore } from "../../store/ingresosStore"
import { useAlimentosStore } from "../../store/alimentosStore"
import { useCombustibleStore } from "../../store/combustibleStore"
import { useMedicamentosStore } from "../../store/medicamentosStore"
import { useOtrosStore } from "../../store/otrosStore"
import PeriodoMes from "./periodoMes"
import Panerl from "./panel"
import { sumarMontos } from "../../utils/calculos"
import BotonCategoria from "./BotonCategoria"
import GraficoPanel from "./graficoPanel"

type Props = {
  abrirMensuales: () => void
  abrirIngresos: () => void
  abrirAlimentos: () => void
  abrirCombustible: () => void
  abrirMedicamentos: () => void
  abrirOtros: () => void
}

export default function Inicio({
  abrirMensuales, abrirIngresos, abrirAlimentos, abrirCombustible, abrirMedicamentos, abrirOtros,}: Props) {

  const periodoSeleccionado = usePeriodoStore(
    (state) => state.periodoSeleccionado
  )


const gastosFijos = useGastosStore((state) => state.gastosFijos)
const cargarGastosFijos = useGastosStore((state) => state.cargarGastosFijos)

const ingresos = useIngresosStore((state) => state.ingresos)
const cargarIngresos = useIngresosStore((state) => state.cargarIngresos)

const gastosAlimentos = useAlimentosStore((state) => state.gastosAlimentos)
const cargarGastosAlimentos = useAlimentosStore((state) => state.cargarGastosAlimentos)

const gastosCombustible = useCombustibleStore((state) => state.gastosCombustible)
const cargarGastosCombustible = useCombustibleStore((state) => state.cargarGastosCombustible)

const gastosMedicamentos = useMedicamentosStore((state) => state.gastosMedicamentos)
const cargarGastosMedicamentos = useMedicamentosStore((state) => state.cargarGastosMedicamentos)

const gastosOtros = useOtrosStore((state) => state.gastosOtros)
const cargarGastosOtros = useOtrosStore((state) => state.cargarGastosOtros)

  const [cargandoResumen, setCargandoResumen] = useState(true)

  const cargarValores = async () => {
    await Promise.all([
          cargarGastosFijos(),
          cargarIngresos(),
          cargarGastosAlimentos(),
          cargarGastosCombustible(),
          cargarGastosMedicamentos(),
          cargarGastosOtros(),
        ])
  }

useEffect(() => {
  const cargarResumen = async () => {
    setCargandoResumen(true)

    try {
      await cargarValores()
    } catch (error) {
      console.error("Error al cargar el resumen:", error)
    } finally {
      setCargandoResumen(false)
    }
  }

  void cargarResumen()
}, [
  cargarGastosFijos,
  cargarIngresos,
  cargarGastosAlimentos,
  cargarGastosCombustible,
  cargarGastosMedicamentos,
  cargarGastosOtros,
])

  const gastosFijosDelPeriodo =  gastosFijos.filter((gasto) => gasto.periodo === periodoSeleccionado)

  const ingresosDelPeriodo = ingresos.filter((ingreso) =>ingreso.periodo === periodoSeleccionado )

  const alimentosDelPeriodo = gastosAlimentos.filter((gasto) =>gasto.periodo === periodoSeleccionado)

  const combustibleDelPeriodo = gastosCombustible.filter((gasto) => gasto.periodo === periodoSeleccionado )

  const medicamentosDelPeriodo = gastosMedicamentos.filter((gasto) => gasto.periodo === periodoSeleccionado )

  const otrosDelPeriodo = gastosOtros.filter((gasto) => gasto.periodo === periodoSeleccionado )

  const totalIngresos = sumarMontos(ingresosDelPeriodo)

  const totalFijos = sumarMontos(gastosFijosDelPeriodo)

  const totalFijosPagados = sumarMontos(
        gastosFijosDelPeriodo.filter((gasto) => gasto.pagado)
        )

  const totalAlimentos = sumarMontos(alimentosDelPeriodo)

  const totalCombustible = sumarMontos(combustibleDelPeriodo)

  const totalMedicamentos = sumarMontos(medicamentosDelPeriodo)

  const totalOtros = sumarMontos(otrosDelPeriodo)

  const totalGastos =
        totalFijos +
        totalAlimentos +
        totalCombustible +
        totalMedicamentos +
        totalOtros

  const totalPendiente = sumarMontos(
        gastosFijosDelPeriodo.filter((gasto) => !gasto.pagado)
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


  return (
    <main className="w-full max-w-5xl mx-auto px-4 py-6">
    
    {/* Selector de período */}
      <PeriodoMes/>

      {/* RESUMEN */}

      {cargandoResumen ? (
        <div className="mb-8 bg-white border border-gray-200 rounded-xl shadow-sm p-5 text-center text-gray-500">
          Cargando panel de resumen...
        </div>
      ) : (
        <Panerl 
        formatoMonto={formatoMonto}
        totalIngresos={totalIngresos}
        disponible={disponible}
        totalGastos={totalGastos}
        totalPendiente={totalPendiente}
        />
      )}

{/* CATEGORÍAS */}


<div className="flex flex-wrap justify-center gap-3">

  <BotonCategoria
    titulo="Ingresos"
    icono="💰"
    total={totalIngresos}
    formatoMonto={formatoMonto}
    onClick={abrirIngresos}
  />

  <BotonCategoria
    titulo="Mensuales"
    icono="📅"
    total={totalFijos}
    formatoMonto={formatoMonto}
    onClick={abrirMensuales}
  />

  <BotonCategoria
    titulo="Alimentos"
    icono="🛒"
    total={totalAlimentos}
    formatoMonto={formatoMonto}
    onClick={abrirAlimentos}
  />

  <BotonCategoria
    titulo="Combustible"
    icono="⛽"
    total={totalCombustible}
    formatoMonto={formatoMonto}
    onClick={abrirCombustible}
  />

  <BotonCategoria
    titulo="Medicamentos"
    icono="💊"
    total={totalMedicamentos}
    formatoMonto={formatoMonto}
    onClick={abrirMedicamentos}
  />

  <BotonCategoria
    titulo="Otros"
    icono="📦"
    total={totalOtros}
    formatoMonto={formatoMonto}
    onClick={abrirOtros}
  />

</div>
{/* GRÁFICO DE GASTOS */}
{!cargandoResumen && (
  <GraficoPanel
    totalFijos={totalFijos}
    totalAlimentos={totalAlimentos}
    totalCombustible={totalCombustible}
    totalMedicamentos={totalMedicamentos}
    totalOtros={totalOtros}
    formatoMonto={formatoMonto}
  />
)}

    </main>
  )
}
import { create } from "zustand"

type PeriodoState = {
  periodoSeleccionado: string
  cambiarPeriodo: (periodo: string) => void
}

const obtenerPeriodoActual = (): string => {
  const fecha = new Date()

  const anio = fecha.getFullYear()
  const mes = String(fecha.getMonth() + 1).padStart(2, "0")

  return `${anio}-${mes}`
}

export const usePeriodoStore = create<PeriodoState>(
  (set) => ({
    periodoSeleccionado: obtenerPeriodoActual(),

    cambiarPeriodo: (periodo) =>
      set({
        periodoSeleccionado: periodo,
      }),
  })
)

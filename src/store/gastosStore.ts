import { create } from "zustand"

import type { GastoFijo, PagoMensual } from "../types/gastos"

import {
  obtenerGastosFijos,
  obtenerPagoMensual,
  agregarGastoFijo as agregarGastoFijoFirebase,
  editarGastoFijo as editarGastoFijoFirebase,
  eliminarGastoFijo as eliminarGastoFijoFirebase,
  obtenerPagosMensuales,
  agregarPagoMensual as agregarPagoMensualFirebase,
  editarPagoMensual as editarPagoMensualFirebase,
} from "../fnFirebase/helper"

type GastosState = {
  // =========================
  // DATOS
  // =========================

  gastosFijos: GastoFijo[]
  pagosMensuales: PagoMensual[]

  // =========================
  // ESTADO DE LA INTERFAZ
  // =========================

  mostrarFormulario: boolean
  editandoId: string | null

  // =========================
  // CARGAR DATOS
  // =========================

  cargarGastosFijos: () => Promise<void>
  cargarPagosMensuales: () => Promise<void>

  // =========================
  // GASTOS FIJOS
  // =========================

  agregarGastoFijo: (
    gasto: Omit<GastoFijo, "id">
  ) => Promise<void>

  editarGastoFijo: (
    id: string,
    gasto: Omit<GastoFijo, "id">
  ) => Promise<void>

  eliminarGastoFijo: (
    id: string
  ) => Promise<void>

  // =========================
  // PAGOS MENSUALES
  // =========================

  agregarPagoMensual: (
    pago: Omit<PagoMensual, "id">
  ) => Promise<void>

  editarPagoMensual: (
    id: string,
    pago: Partial<Omit<PagoMensual, "id">>
  ) => Promise<void>

  cambiarEstadoGastoFijo: (
    gastoFijoId: string,
    periodo: string,
    pagado: boolean
  ) => Promise<void>

  // =========================
  // FORMULARIO
  // =========================

  mostrarForm: () => void
  ocultarForm: () => void
  comenzarEdicion: (id: string) => void
  cancelarEdicion: () => void
}

export const useGastosStore = create<GastosState>((set) => ({
  // =========================
  // ESTADO INICIAL
  // =========================

  gastosFijos: [],
  pagosMensuales: [],

  mostrarFormulario: false,
  editandoId: null,

  // =========================
  // CARGAR DATOS
  // =========================

  cargarGastosFijos: async () => {
    const gastos = await obtenerGastosFijos()

    set({
      gastosFijos: gastos,
    })
  },

  cargarPagosMensuales: async () => {
    const pagos = await obtenerPagosMensuales()

    set({
      pagosMensuales: pagos,
    })
  },

  // =========================
  // GASTOS FIJOS
  // =========================

  agregarGastoFijo: async (gasto) => {
    const nuevoGasto =
      await agregarGastoFijoFirebase(gasto)

    set((state) => ({
      gastosFijos: [
        ...state.gastosFijos,
        nuevoGasto,
      ],
    }))
  },

  editarGastoFijo: async (id, gasto) => {
    await editarGastoFijoFirebase(id, gasto)

    set((state) => ({
      gastosFijos: state.gastosFijos.map((item) =>
        item.id === id
          ? {
              ...item,
              ...gasto,
            }
          : item
      ),
    }))
  },

  eliminarGastoFijo: async (id) => {
    await eliminarGastoFijoFirebase(id)

    set((state) => ({
      gastosFijos: state.gastosFijos.filter(
        (item) => item.id !== id
      ),
    }))
  },

  // =========================
  // PAGOS MENSUALES
  // =========================

  agregarPagoMensual: async (pago) => {
    const nuevoPago =
      await agregarPagoMensualFirebase(pago)

    set((state) => ({
      pagosMensuales: [
        ...state.pagosMensuales,
        nuevoPago,
      ],
    }))
  },

  editarPagoMensual: async (id, pago) => {
    await editarPagoMensualFirebase(
      id,
      pago
    )

    set((state) => ({
      pagosMensuales: state.pagosMensuales.map(
        (item) =>
          item.id === id
            ? {
                ...item,
                ...pago,
              }
            : item
      ),
    }))
  },

  cambiarEstadoGastoFijo: async (
    gastoFijoId,
    periodo,
    pagado
  ) => {
    const pagoExistente =
      await obtenerPagoMensual(
        gastoFijoId,
        periodo
      )

    if (pagoExistente) {
      await editarPagoMensualFirebase(
        pagoExistente.id,
        { pagado }
      )

      set((state) => ({
        pagosMensuales:
          state.pagosMensuales.map(
            (pago) =>
              pago.id === pagoExistente.id
                ? {
                    ...pago,
                    pagado,
                  }
                : pago
          ),
      }))

      return
    }

    const nuevoPago =
      await agregarPagoMensualFirebase({
        gastoFijoId,
        periodo,
        pagado,
      })

    set((state) => ({
      pagosMensuales: [
        ...state.pagosMensuales,
        nuevoPago,
      ],
    }))
  },

  // =========================
  // FORMULARIO
  // =========================

  mostrarForm: () => {
    set({
      mostrarFormulario: true,
      editandoId: null,
    })
  },

  ocultarForm: () => {
    set({
      mostrarFormulario: false,
      editandoId: null,
    })
  },

  comenzarEdicion: (id) => {
    set({
      mostrarFormulario: true,
      editandoId: id,
    })
  },

  cancelarEdicion: () => {
    set({
      mostrarFormulario: false,
      editandoId: null,
    })
  },
}))
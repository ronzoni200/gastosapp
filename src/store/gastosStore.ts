import { create } from "zustand"

import type { GastoFijo } from "../types/gastos"

import {
  obtenerGastosFijos,
  agregarGastoFijo as agregarGastoFijoFirebase,
  editarGastoFijo as editarGastoFijoFirebase,
  eliminarGastoFijo as eliminarGastoFijoFirebase,
} from "../fnFirebase/helper"

type GastosState = {
  gastosFijos: GastoFijo[]

  mostrarFormulario: boolean
  editandoId: string | null

  cargarGastosFijos: () => Promise<void>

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

  cambiarEstadoGastoFijo: (
    id: string,
    pagado: boolean
  ) => Promise<void>

  mostrarForm: () => void
  ocultarForm: () => void
  comenzarEdicion: (id: string) => void
  cancelarEdicion: () => void
}

export const useGastosStore = create<GastosState>((set) => ({
  gastosFijos: [],

  mostrarFormulario: false,
  editandoId: null,

  cargarGastosFijos: async () => {
    const gastos = await obtenerGastosFijos()

    set({
      gastosFijos: gastos,
    })
  },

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

  cambiarEstadoGastoFijo: async (
    id,
    pagado
  ) => {
    const gasto = useGastosStore
      .getState()
      .gastosFijos.find(
        (item) => item.id === id
      )

    if (!gasto) {
      return
    }

    await editarGastoFijoFirebase(id, {
      ...gasto,
      pagado,
    })

    set((state) => ({
      gastosFijos: state.gastosFijos.map(
        (item) =>
          item.id === id
            ? {
                ...item,
                pagado,
              }
            : item
      ),
    }))
  },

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
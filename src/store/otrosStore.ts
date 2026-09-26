import { create } from "zustand"

import type { GastoOtro } from "../types/gastos"

import {
  agregarGastoOtro,
  editarGastoOtro,
  eliminarGastoOtro,
  obtenerGastosOtros,
} from "../fnFirebase/helperOtros"

type OtrosStore = {
  gastosOtros: GastoOtro[]

  mostrarFormulario: boolean
  editandoId: string | null

  cargarGastosOtros: () => Promise<void>

  agregarGastoOtro: (
    gasto: Omit<GastoOtro, "id">
  ) => Promise<void>

  editarGastoOtro: (
    id: string,
    gasto: Omit<GastoOtro, "id">
  ) => Promise<void>

  eliminarGastoOtro: (
    id: string
  ) => Promise<void>

  mostrarForm: () => void
  ocultarForm: () => void

  comenzarEdicion: (id: string) => void
  cancelarEdicion: () => void
}

export const useOtrosStore =
  create<OtrosStore>((set) => ({
    gastosOtros: [],

    mostrarFormulario: false,
    editandoId: null,

    cargarGastosOtros: async () => {
      const gastos =
        await obtenerGastosOtros()

      set({
        gastosOtros: gastos,
      })
    },

    agregarGastoOtro: async (gasto) => {
      await agregarGastoOtro(gasto)

      const gastos =
        await obtenerGastosOtros()

      set({
        gastosOtros: gastos,
      })
    },

    editarGastoOtro: async (
      id,
      gasto
    ) => {
      await editarGastoOtro(id, gasto)

      const gastos =
        await obtenerGastosOtros()

      set({
        gastosOtros: gastos,
      })
    },

    eliminarGastoOtro: async (id) => {
      await eliminarGastoOtro(id)

      const gastos =
        await obtenerGastosOtros()

      set({
        gastosOtros: gastos,
      })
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
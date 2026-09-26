import { create } from "zustand"

import type { GastoCombustible } from "../types/gastos"

import {
  agregarGastoCombustible,
  editarGastoCombustible,
  eliminarGastoCombustible,
  obtenerGastosCombustible,
} from "../fnFirebase/helperCombustible"

type CombustibleStore = {
  gastosCombustible: GastoCombustible[]

  mostrarFormulario: boolean
  editandoId: string | null

  cargarGastosCombustible: () => Promise<void>

  agregarGastoCombustible: (
    gasto: Omit<GastoCombustible, "id">
  ) => Promise<void>

  editarGastoCombustible: (
    id: string,
    gasto: Omit<GastoCombustible, "id">
  ) => Promise<void>

  eliminarGastoCombustible: (
    id: string
  ) => Promise<void>

  mostrarForm: () => void
  ocultarForm: () => void

  comenzarEdicion: (id: string) => void
  cancelarEdicion: () => void
}

export const useCombustibleStore =
  create<CombustibleStore>((set) => ({
    gastosCombustible: [],

    mostrarFormulario: false,
    editandoId: null,

    cargarGastosCombustible: async () => {
      const gastos =
        await obtenerGastosCombustible()

      set({
        gastosCombustible: gastos,
      })
    },

    agregarGastoCombustible: async (gasto) => {
      await agregarGastoCombustible(gasto)

      const gastos =
        await obtenerGastosCombustible()

      set({
        gastosCombustible: gastos,
      })
    },

    editarGastoCombustible: async (
      id,
      gasto
    ) => {
      await editarGastoCombustible(id, gasto)

      const gastos =
        await obtenerGastosCombustible()

      set({
        gastosCombustible: gastos,
      })
    },

    eliminarGastoCombustible: async (id) => {
      await eliminarGastoCombustible(id)

      const gastos =
        await obtenerGastosCombustible()

      set({
        gastosCombustible: gastos,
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
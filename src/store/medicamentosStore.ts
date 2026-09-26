import { create } from "zustand"

import type { GastoMedicamento } from "../types/gastos"

import {
  agregarGastoMedicamento,
  editarGastoMedicamento,
  eliminarGastoMedicamento,
  obtenerGastosMedicamentos,
} from "../fnFirebase/helperMedicamentos"

type MedicamentosStore = {
  gastosMedicamentos: GastoMedicamento[]

  mostrarFormulario: boolean
  editandoId: string | null

  cargarGastosMedicamentos: () => Promise<void>

  agregarGastoMedicamento: (
    gasto: Omit<GastoMedicamento, "id">
  ) => Promise<void>

  editarGastoMedicamento: (
    id: string,
    gasto: Omit<GastoMedicamento, "id">
  ) => Promise<void>

  eliminarGastoMedicamento: (
    id: string
  ) => Promise<void>

  mostrarForm: () => void
  ocultarForm: () => void

  comenzarEdicion: (id: string) => void
  cancelarEdicion: () => void
}

export const useMedicamentosStore =
  create<MedicamentosStore>((set) => ({
    gastosMedicamentos: [],

    mostrarFormulario: false,
    editandoId: null,

    cargarGastosMedicamentos: async () => {
      const gastos =
        await obtenerGastosMedicamentos()

      set({
        gastosMedicamentos: gastos,
      })
    },

    agregarGastoMedicamento: async (gasto) => {
      await agregarGastoMedicamento(gasto)

      const gastos =
        await obtenerGastosMedicamentos()

      set({
        gastosMedicamentos: gastos,
      })
    },

    editarGastoMedicamento: async (
      id,
      gasto
    ) => {
      await editarGastoMedicamento(id, gasto)

      const gastos =
        await obtenerGastosMedicamentos()

      set({
        gastosMedicamentos: gastos,
      })
    },

    eliminarGastoMedicamento: async (id) => {
      await eliminarGastoMedicamento(id)

      const gastos =
        await obtenerGastosMedicamentos()

      set({
        gastosMedicamentos: gastos,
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
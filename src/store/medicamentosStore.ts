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

  cargando: boolean
  guardando: boolean
  eliminando: boolean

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

    cargando: false,
    guardando: false,
    eliminando: false,

    cargarGastosMedicamentos: async () => {
      set({ cargando: true })

      try {
        const gastos =
          await obtenerGastosMedicamentos()

        set({
          gastosMedicamentos: gastos,
        })
      } finally {
        set({ cargando: false })
      }
    },

    agregarGastoMedicamento: async (gasto) => {
      set({ guardando: true })

      try {
        await agregarGastoMedicamento(gasto)

        const gastos =
          await obtenerGastosMedicamentos()

        set({
          gastosMedicamentos: gastos,
        })
      } finally {
        set({ guardando: false })
      }
    },

    editarGastoMedicamento: async (
      id,
      gasto
    ) => {
      set({ guardando: true })

      try {
        await editarGastoMedicamento(
          id,
          gasto
        )

        const gastos =
          await obtenerGastosMedicamentos()

        set({
          gastosMedicamentos: gastos,
        })
      } finally {
        set({ guardando: false })
      }
    },

    eliminarGastoMedicamento: async (id) => {
      set({ eliminando: true })

      try {
        await eliminarGastoMedicamento(id)

        const gastos =
          await obtenerGastosMedicamentos()

        set({
          gastosMedicamentos: gastos,
        })
      } finally {
        set({ eliminando: false })
      }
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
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

  cargando: boolean
  guardando: boolean
  eliminando: boolean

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

    cargando: false,
    guardando: false,
    eliminando: false,

    cargarGastosCombustible: async () => {
      set({ cargando: true })

      try {
        const gastos =
          await obtenerGastosCombustible()

        set({
          gastosCombustible: gastos,
        })
      } finally {
        set({ cargando: false })
      }
    },

    agregarGastoCombustible: async (gasto) => {
      set({ guardando: true })

      try {
        await agregarGastoCombustible(gasto)

        const gastos =
          await obtenerGastosCombustible()

        set({
          gastosCombustible: gastos,
        })
      } finally {
        set({ guardando: false })
      }
    },

    editarGastoCombustible: async (
      id,
      gasto
    ) => {
      set({ guardando: true })

      try {
        await editarGastoCombustible(
          id,
          gasto
        )

        const gastos =
          await obtenerGastosCombustible()

        set({
          gastosCombustible: gastos,
        })
      } finally {
        set({ guardando: false })
      }
    },

    eliminarGastoCombustible: async (id) => {
      set({ eliminando: true })

      try {
        await eliminarGastoCombustible(id)

        const gastos =
          await obtenerGastosCombustible()

        set({
          gastosCombustible: gastos,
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
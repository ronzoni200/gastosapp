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

  cargando: boolean
  guardando: boolean
  eliminando: boolean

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

    cargando: false,
    guardando: false,
    eliminando: false,

    cargarGastosOtros: async () => {
      set({ cargando: true })

      try {
        const gastos =
          await obtenerGastosOtros()

        set({
          gastosOtros: gastos,
        })
      } finally {
        set({ cargando: false })
      }
    },

    agregarGastoOtro: async (gasto) => {
      set({ guardando: true })

      try {
        await agregarGastoOtro(gasto)

        const gastos =
          await obtenerGastosOtros()

        set({
          gastosOtros: gastos,
        })
      } finally {
        set({ guardando: false })
      }
    },

    editarGastoOtro: async (
      id,
      gasto
    ) => {
      set({ guardando: true })

      try {
        await editarGastoOtro(
          id,
          gasto
        )

        const gastos =
          await obtenerGastosOtros()

        set({
          gastosOtros: gastos,
        })
      } finally {
        set({ guardando: false })
      }
    },

    eliminarGastoOtro: async (id) => {
      set({ eliminando: true })

      try {
        await eliminarGastoOtro(id)

        const gastos =
          await obtenerGastosOtros()

        set({
          gastosOtros: gastos,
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
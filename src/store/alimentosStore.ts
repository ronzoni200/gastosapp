import { create } from "zustand"

import type { GastoAlimento } from "../types/gastos"

import {
  obtenerGastosAlimentos,
  agregarGastoAlimento as agregarGastoAlimentoFirebase,
  editarGastoAlimento as editarGastoAlimentoFirebase,
  eliminarGastoAlimento as eliminarGastoAlimentoFirebase,
} from "../fnFirebase/helperAlimentos"

type AlimentosStore = {
  gastosAlimentos: GastoAlimento[]

  mostrarFormulario: boolean
  editandoId: string | null

  cargando: boolean
  guardando: boolean
  eliminando: boolean

  cargarGastosAlimentos: () => Promise<void>

  agregarGastoAlimento: (
    gasto: Omit<GastoAlimento, "id">
  ) => Promise<void>

  editarGastoAlimento: (
    id: string,
    gasto: Omit<GastoAlimento, "id">
  ) => Promise<void>

  eliminarGastoAlimento: (
    id: string
  ) => Promise<void>

  mostrarForm: () => void
  ocultarForm: () => void

  comenzarEdicion: (id: string) => void
  cancelarEdicion: () => void
}

export const useAlimentosStore =
  create<AlimentosStore>((set, get) => ({
    gastosAlimentos: [],

    mostrarFormulario: false,
    editandoId: null,

    cargando: false,
    guardando: false,
    eliminando: false,

    cargarGastosAlimentos: async () => {
      set({
        cargando: true,
      })

      try {
        const gastos =
          await obtenerGastosAlimentos()

        set({
          gastosAlimentos: gastos,
        })
      } catch (error) {
        console.error(
          "Error al cargar los gastos de alimentos:",
          error
        )
      } finally {
        set({
          cargando: false,
        })
      }
    },

    agregarGastoAlimento: async (gasto) => {
      set({
        guardando: true,
      })

      try {
        const id =
          await agregarGastoAlimentoFirebase(
            gasto
          )

        const nuevoGasto: GastoAlimento = {
          id,
          ...gasto,
        }

        set((state) => ({
          gastosAlimentos: [
            ...state.gastosAlimentos,
            nuevoGasto,
          ],
        }))
      } catch (error) {
        console.error(
          "Error al agregar el gasto de alimento:",
          error
        )

        throw error
      } finally {
        set({
          guardando: false,
        })
      }
    },

    editarGastoAlimento: async (
      id,
      gasto
    ) => {
      set({
        guardando: true,
      })

      try {
        await editarGastoAlimentoFirebase(
          id,
          gasto
        )

        set((state) => ({
          gastosAlimentos:
            state.gastosAlimentos.map(
              (gastoActual) =>
                gastoActual.id === id
                  ? {
                      id,
                      ...gasto,
                    }
                  : gastoActual
            ),
        }))
      } catch (error) {
        console.error(
          "Error al editar el gasto de alimento:",
          error
        )

        throw error
      } finally {
        set({
          guardando: false,
        })
      }
    },

    eliminarGastoAlimento: async (id) => {
      set({
        eliminando: true,
      })

      try {
        await eliminarGastoAlimentoFirebase(
          id
        )

        set((state) => ({
          gastosAlimentos:
            state.gastosAlimentos.filter(
              (gasto) => gasto.id !== id
            ),
        }))
      } catch (error) {
        console.error(
          "Error al eliminar el gasto de alimento:",
          error
        )

        throw error
      } finally {
        set({
          eliminando: false,
        })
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
      const gasto =
        get().gastosAlimentos.find(
          (gasto) => gasto.id === id
        )

      if (!gasto) return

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
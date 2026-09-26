import { create } from "zustand"

import type { Ingreso } from "../types/gastos"

import {
  obtenerIngresos,
  agregarIngreso as agregarIngresoFirebase,
  editarIngreso as editarIngresoFirebase,
  eliminarIngreso as eliminarIngresoFirebase,
} from "../fnFirebase/helperIngresos"

type IngresosState = {
  ingresos: Ingreso[]

  cargando: boolean
  guardando: boolean
  eliminando: boolean

  cargarIngresos: () => Promise<void>

  agregarIngreso: (
    ingreso: Omit<Ingreso, "id">
  ) => Promise<void>

  editarIngreso: (
    id: string,
    ingreso: Partial<Omit<Ingreso, "id">>
  ) => Promise<void>

  eliminarIngreso: (
    id: string
  ) => Promise<void>
}

export const useIngresosStore =
  create<IngresosState>((set) => ({
    ingresos: [],

    cargando: false,
    guardando: false,
    eliminando: false,

    cargarIngresos: async () => {
      set({ cargando: true })

      try {
        const ingresos =
          await obtenerIngresos()

        set({ ingresos })
      } finally {
        set({ cargando: false })
      }
    },

    agregarIngreso: async (ingreso) => {
      set({ guardando: true })

      try {
        const nuevoIngreso =
          await agregarIngresoFirebase(
            ingreso
          )

        set((state) => ({
          ingresos: [
            ...state.ingresos,
            nuevoIngreso,
          ],
        }))
      } finally {
        set({ guardando: false })
      }
    },

    editarIngreso: async (
      id,
      ingreso
    ) => {
      set({ guardando: true })

      try {
        await editarIngresoFirebase(
          id,
          ingreso
        )

        set((state) => ({
          ingresos: state.ingresos.map(
            (item) =>
              item.id === id
                ? {
                    ...item,
                    ...ingreso,
                  }
                : item
          ),
        }))
      } finally {
        set({ guardando: false })
      }
    },

    eliminarIngreso: async (id) => {
      set({ eliminando: true })

      try {
        await eliminarIngresoFirebase(id)

        set((state) => ({
          ingresos:
            state.ingresos.filter(
              (item) => item.id !== id
            ),
        }))
      } finally {
        set({ eliminando: false })
      }
    },
  }))
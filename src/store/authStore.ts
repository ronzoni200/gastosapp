import { create } from "zustand"

import type { User } from "firebase/auth"

import {
  iniciarSesion,
  cerrarSesion,
} from "../fnFirebase/helperAuth"

import {
  obtenerUsuario,
  crearPerfilUsuario,
} from "../fnFirebase/helperUsuarios"

type AuthState = {
  usuario: User | null
  cargando: boolean

  iniciarSesion: (
    email: string,
    password: string
  ) => Promise<void>

  cerrarSesion: () => Promise<void>

  establecerUsuario: (
    usuario: User | null
  ) => Promise<void>
}

export const useAuthStore = create<AuthState>(
  (set) => ({
    usuario: null,
    cargando: true,

    iniciarSesion: async (
      email,
      password
    ) => {
      const usuario = await iniciarSesion(
        email,
        password
      )

      const perfilExistente =
        await obtenerUsuario(usuario.uid)

      if (!perfilExistente) {
        await crearPerfilUsuario(
          usuario.uid,
          usuario.email || ""
        )
              }

      set({
        usuario,
        cargando: false,
      })
    },

    cerrarSesion: async () => {
      await cerrarSesion()

      set({
        usuario: null,
      })
    },

    establecerUsuario: async (
      usuario
    ) => {
      if (usuario) {
        const perfilExistente =
          await obtenerUsuario(usuario.uid)

        if (!perfilExistente) {
         await crearPerfilUsuario(
            usuario.uid,
            usuario.email || ""
          )
        }
      }

      set({
        usuario,
        cargando: false,
      })
    },
  })
)
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth"

import { auth } from "../config/firebase"

export const iniciarSesion = async (
  email: string,
  password: string
): Promise<User> => {
  const resultado = await signInWithEmailAndPassword(
    auth,
    email,
    password
  )

  return resultado.user
}

export const cerrarSesion = async (): Promise<void> => {
  await signOut(auth)
}

export const escucharEstadoAuth = (
  callback: (usuario: User | null) => void
) => {
  return onAuthStateChanged(auth, callback)
}
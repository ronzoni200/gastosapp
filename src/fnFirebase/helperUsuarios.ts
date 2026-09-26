import {
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore"

import { db } from "../config/firebase"

import type { Usuario } from "../types/gastos"

const usuariosRef = "usuarios"

const obtenerNombreUsuario = (
  uid: string
): string => {
  if (
    uid === "FTmaoibGWKeTk90fd6yv3w8x6r93"
  ) {
    return "Gustavo"
  }

  if (
    uid === "7OrWMf2O81Pb7f0c0PJHnADawhG2"
  ) {
    return "Tefy"
  }

  return "Usuario"
}

export const obtenerUsuario = async (
  id: string
): Promise<Usuario | null> => {
  const referencia = doc(
    db,
    usuariosRef,
    id
  )

  const documento = await getDoc(referencia)

  if (!documento.exists()) {
    return null
  }

  return {
    id: documento.id,
    ...documento.data(),
  } as Usuario
}

export const guardarUsuario = async (
  usuario: Usuario
): Promise<void> => {
  const referencia = doc(
    db,
    usuariosRef,
    usuario.id
  )

  await setDoc(referencia, usuario)
}

export const crearPerfilUsuario = async (
  uid: string,
  email: string
): Promise<void> => {
  const usuario: Usuario = {
    id: uid,
    nombre: obtenerNombreUsuario(uid),
    email,
  }

  await guardarUsuario(usuario)
}


export const obtenerNombrePorUid = (
  uid: string
): string => {
  return obtenerNombreUsuario(uid)
}
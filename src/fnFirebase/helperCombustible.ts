import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore"

import { db } from "../config/firebase"

import type { GastoCombustible } from "../types/gastos"

const gastosCombustibleRef = collection(
  db,
  "gastosCombustible"
)

export const obtenerGastosCombustible =
  async (): Promise<GastoCombustible[]> => {
    const snapshot = await getDocs(
      gastosCombustibleRef
    )

    return snapshot.docs.map((documento) => {
      const data = documento.data()

      const fecha = data.fecha as string

      return {
        id: documento.id,
        monto: data.monto,
        tipo: data.tipo,
        fecha,
        periodo:
          data.periodo ||
          fecha.substring(0, 7),
        usuarioId: data.usuarioId || "",
      }
    })
  }

export const agregarGastoCombustible = async (
  gasto: Omit<GastoCombustible, "id">
) => {
  await addDoc(
    gastosCombustibleRef,
    gasto
  )
}

export const editarGastoCombustible = async (
  id: string,
  gasto: Omit<GastoCombustible, "id">
) => {
  const gastoRef = doc(
    db,
    "gastosCombustible",
    id
  )

  await updateDoc(gastoRef, gasto)
}

export const eliminarGastoCombustible = async (
  id: string
) => {
  const gastoRef = doc(
    db,
    "gastosCombustible",
    id
  )

  await deleteDoc(gastoRef)
}
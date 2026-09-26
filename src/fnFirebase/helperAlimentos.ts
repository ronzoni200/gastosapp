import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore"

import type { GastoAlimento } from "../types/gastos"
import { db } from "../config/firebase"

const gastosAlimentosRef = collection(
  db,
  "gastosAlimentos"
)

export const obtenerGastosAlimentos = async (): Promise<
  GastoAlimento[]
> => {
  const snapshot = await getDocs(
    gastosAlimentosRef
  )

  return snapshot.docs.map((documento) => {
    const data = documento.data()

    const fecha = data.fecha as string

    return {
      id: documento.id,
      monto: data.monto,
      detalle: data.detalle,
      fecha,
      periodo:
        data.periodo ||
        fecha.substring(0, 7),
      usuarioId: data.usuarioId || "",
    }
  })
}

export const agregarGastoAlimento = async (
  gasto: Omit<GastoAlimento, "id">
): Promise<string> => {
  const documento = await addDoc(
    gastosAlimentosRef,
    gasto
  )

  return documento.id
}

export const editarGastoAlimento = async (
  id: string,
  gasto: Omit<GastoAlimento, "id">
): Promise<void> => {
  const gastoRef = doc(
    db,
    "gastosAlimentos",
    id
  )

  await updateDoc(gastoRef, gasto)
}

export const eliminarGastoAlimento = async (
  id: string
): Promise<void> => {
  const gastoRef = doc(
    db,
    "gastosAlimentos",
    id
  )

  await deleteDoc(gastoRef)
}
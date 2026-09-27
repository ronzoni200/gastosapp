import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore"

import { db } from "../config/firebase"

import type { GastoOtro } from "../types/gastos"

const gastosOtrosRef = collection(
  db,
  "gastosOtros"
)

export const obtenerGastosOtros =
  async (): Promise<GastoOtro[]> => {
    const snapshot = await getDocs(
      gastosOtrosRef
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

export const agregarGastoOtro = async (
  gasto: Omit<GastoOtro, "id">
) => {
  await addDoc(
    gastosOtrosRef,
    gasto
  )
}

export const editarGastoOtro = async (
  id: string,
  gasto: Omit<GastoOtro, "id">
) => {
  const gastoRef = doc(
    db,
    "gastosOtros",
    id
  )

  await updateDoc(gastoRef, gasto)
}

export const eliminarGastoOtro = async (
  id: string
) => {
  const gastoRef = doc(
    db,
    "gastosOtros",
    id
  )

  await deleteDoc(gastoRef)
}
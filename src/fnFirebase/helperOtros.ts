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

    return snapshot.docs.map((documento) => ({
      id: documento.id,
      ...documento.data(),
    })) as GastoOtro[]
  }

export const agregarGastoOtro = async (
  gasto: Omit<GastoOtro, "id">
) => {
  await addDoc(gastosOtrosRef, gasto)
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
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore"

import { db } from "../config/firebase"
import type { GastoMedicamento } from "../types/gastos"

const gastosMedicamentosRef = collection(
  db,
  "gastosMedicamentos"
)

export const obtenerGastosMedicamentos =
  async (): Promise<GastoMedicamento[]> => {
    const snapshot = await getDocs(
      gastosMedicamentosRef
    )

    return snapshot.docs.map((documento) => ({
      id: documento.id,
      ...documento.data(),
    })) as GastoMedicamento[]
  }

export const agregarGastoMedicamento = async (
  gasto: Omit<GastoMedicamento, "id">
) => {
  await addDoc(gastosMedicamentosRef, gasto)
}

export const editarGastoMedicamento = async (
  id: string,
  gasto: Omit<GastoMedicamento, "id">
) => {
  const gastoRef = doc(
    db,
    "gastosMedicamentos",
    id
  )

  await updateDoc(gastoRef, gasto)
}

export const eliminarGastoMedicamento = async (
  id: string
) => {
  const gastoRef = doc(
    db,
    "gastosMedicamentos",
    id
  )

  await deleteDoc(gastoRef)
}
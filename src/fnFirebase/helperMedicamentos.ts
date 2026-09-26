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

export const agregarGastoMedicamento = async (
  gasto: Omit<GastoMedicamento, "id">
) => {
  await addDoc(
    gastosMedicamentosRef,
    gasto
  )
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
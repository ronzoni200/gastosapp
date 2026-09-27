import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore"

import { db } from "../config/firebase"
import type { GastoFijo } from "../types/gastos"

const gastosFijosRef = collection(db, "gastosFijos")

export const obtenerGastosFijos = async (): Promise<GastoFijo[]> => {
  const snapshot = await getDocs(gastosFijosRef)

  return snapshot.docs.map((documento) => {
    const data = documento.data()

    return {
      id: documento.id,
      nombre: data.nombre,
      monto: data.monto,
      fecha: data.fecha,
      periodo: data.periodo || data.fecha?.substring(0, 7) || "",
      usuarioId: data.usuarioId || "",
      pagado: data.pagado ?? false,
    }
  })
}

export const agregarGastoFijo = async (
  gasto: Omit<GastoFijo, "id">
): Promise<GastoFijo> => {
  const documento = await addDoc(gastosFijosRef, gasto)

  return {
    id: documento.id,
    ...gasto,
  }
}

export const editarGastoFijo = async (
  id: string,
  gasto: Omit<GastoFijo, "id">
): Promise<void> => {
  const referencia = doc(db, "gastosFijos", id)

  await updateDoc(referencia, gasto)
}

export const eliminarGastoFijo = async (
  id: string
): Promise<void> => {
  const referencia = doc(db, "gastosFijos", id)

  await deleteDoc(referencia)
}
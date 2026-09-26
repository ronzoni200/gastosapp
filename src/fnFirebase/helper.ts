import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore"

import { db } from "../config/firebase"
import type { GastoFijo, PagoMensual } from "../types/gastos"

const gastosFijosRef = collection(db, "gastosFijos")
const pagosMensualesRef = collection(db, "pagosMensuales")

// =========================
// GASTOS FIJOS
// =========================

export const obtenerGastosFijos = async (): Promise<GastoFijo[]> => {
  const snapshot = await getDocs(gastosFijosRef)

  return snapshot.docs.map((documento) => ({
    id: documento.id,
    ...documento.data(),
  })) as GastoFijo[]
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

export const eliminarGastoFijo = async (id: string): Promise<void> => {
  const referencia = doc(db, "gastosFijos", id)

  await deleteDoc(referencia)
}

// =========================
// PAGOS MENSUALES
// =========================

export const obtenerPagosMensuales = async (): Promise<PagoMensual[]> => {
  const snapshot = await getDocs(pagosMensualesRef)

  return snapshot.docs.map((documento) => ({
    id: documento.id,
    ...documento.data(),
  })) as PagoMensual[]
}

export const agregarPagoMensual = async (
  pago: Omit<PagoMensual, "id">
): Promise<PagoMensual> => {
  const documento = await addDoc(pagosMensualesRef, pago)

  return {
    id: documento.id,
    ...pago,
  }
}

export const editarPagoMensual = async (
  id: string,
  pago: Partial<Omit<PagoMensual, "id">>
): Promise<void> => {
  const referencia = doc(db, "pagosMensuales", id)

  await updateDoc(referencia, pago)
}

export const obtenerPagoMensual = async (
  gastoFijoId: string,
  periodo: string
): Promise<PagoMensual | null> => {
  const snapshot = await getDocs(pagosMensualesRef)

  const pago = snapshot.docs.find((documento) => {
    const data = documento.data()

    return (
      data.gastoFijoId === gastoFijoId &&
      data.periodo === periodo
    )
  })

  if (!pago) {
    return null
  }

  return {
    id: pago.id,
    ...pago.data(),
  } as PagoMensual
}
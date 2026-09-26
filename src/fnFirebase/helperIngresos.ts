import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore"

import { db } from "../config/firebase"

import type { Ingreso } from "../types/gastos"

const ingresosRef = collection(
  db,
  "ingresos"
)

export const obtenerIngresos = async (): Promise<
  Ingreso[]
> => {
  const snapshot = await getDocs(ingresosRef)

  return snapshot.docs.map((documento) => ({
    id: documento.id,
    ...documento.data(),
  })) as Ingreso[]
}

export const agregarIngreso = async (
  ingreso: Omit<Ingreso, "id">
): Promise<Ingreso> => {
  const documento = await addDoc(
    ingresosRef,
    ingreso
  )

  return {
    id: documento.id,
    ...ingreso,
  }
}

export const editarIngreso = async (
  id: string,
  ingreso: Partial<Omit<Ingreso, "id">>
): Promise<void> => {
  const referencia = doc(
    db,
    "ingresos",
    id
  )

  await updateDoc(
    referencia,
    ingreso
  )
}

export const eliminarIngreso = async (
  id: string
): Promise<void> => {
  const referencia = doc(
    db,
    "ingresos",
    id
  )

  await deleteDoc(referencia)
}
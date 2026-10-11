
export function sumarMontos<T extends { monto: number }>(
  elementos: T[]
): number {
  return elementos.reduce(
    (total, elemento) => total + elemento.monto,
    0
  )
}
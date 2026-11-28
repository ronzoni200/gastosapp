// Ordena del más nuevo al más viejo según `fecha` (formato "YYYY-MM-DD").
// Devuelve una copia: no modifica el arreglo original.
export function ordenarPorFechaDesc<T extends { fecha: string }>(
  elementos: T[]
): T[] {
  return [...elementos].sort((a, b) => b.fecha.localeCompare(a.fecha))
}

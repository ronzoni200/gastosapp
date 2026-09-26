export const obtenerPeriodoActual = () => {
  const fecha = new Date()

  return {
    anio: fecha.getFullYear(),
    mes: fecha.getMonth() + 1,
  }
}
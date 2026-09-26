export type GastoFijo = {
  id: string
  nombre: string
  monto: number
}

export type GastoAlimento = {
  id: string
  monto: number
  detalle: string
  fecha: string
  periodo: string
  usuarioId: string
}

export type GastoCombustible = {
  id: string
  monto: number
  tipo: "NAFTA" | "GNC"
  fecha: string
  periodo: string
  usuarioId: string
}

export type GastoMedicamento = {
  id: string
  monto: number
  detalle: string
  fecha: string
  periodo: string
  usuarioId: string
}

export type GastoOtro = {
  id: string
  monto: number
  detalle: string
  fecha: string
}

export type Periodo = {
  anio: number
  mes: number
}

export type PagoMensual = {
  id: string
  gastoFijoId: string
  periodo: string // "2026-09"
  pagado: boolean
}

export type Usuario = {
  id: string
  nombre: string
  email: string
}

export type Ingreso = {
  id: string
  monto: number
  detalle: string
  fecha: string
  periodo: string
  usuarioId: string
}
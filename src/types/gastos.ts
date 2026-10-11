export type GastoFijo = {
  id: string
  nombre: string
  monto: number
  fecha: string
  periodo: string
  usuarioId: string
  pagado: boolean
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
  periodo: string
  usuarioId: string
}

export type Periodo = {
  anio: number
  mes: number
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
export type Pantalla =
  | "inicio"
  | "mensuales"
  | "ingresos"
  | "alimentos"
  | "combustible"
  | "medicamentos"
  | "otros"
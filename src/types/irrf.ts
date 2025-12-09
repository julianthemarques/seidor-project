export interface CalculoIRRF {
  salarioBaseIR: number
  descontoIRRF: number
  aliquotaAplicada: number
}

export interface FaixaIRRF {
  limiteMin: number
  limiteMax: number | null
  aliquota: number
  parcelaDeduzir: number
}


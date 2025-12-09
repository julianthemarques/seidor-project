import type { CalculoIRRF, FaixaIRRF } from '@/types/irrf'

const DEDUCAO_POR_DEPENDENTE = 189.59

const FAIXAS_IRRF: FaixaIRRF[] = [
  { limiteMin: 0, limiteMax: 2259.20, aliquota: 0, parcelaDeduzir: 0 },
  { limiteMin: 2259.21, limiteMax: 2826.65, aliquota: 0.075, parcelaDeduzir: 169.44 },
  { limiteMin: 2826.66, limiteMax: 3751.05, aliquota: 0.15, parcelaDeduzir: 381.44 },
  { limiteMin: 3751.06, limiteMax: 4664.68, aliquota: 0.225, parcelaDeduzir: 662.77 },
  { limiteMin: 4664.69, limiteMax: null, aliquota: 0.275, parcelaDeduzir: 896.00 },
]

export function calcularIRRF(
  salarioBruto: number,
  descontoPrevidencia: number,
  numeroDependentes: number
): CalculoIRRF {
  const deducaoPorDependente = numeroDependentes * DEDUCAO_POR_DEPENDENTE
  const salarioBaseIR = salarioBruto - descontoPrevidencia - deducaoPorDependente

  if (salarioBaseIR <= 0) {
    return {
      salarioBaseIR: 0,
      descontoIRRF: 0,
      aliquotaAplicada: 0,
    }
  }

  const faixa = FAIXAS_IRRF.find((f) => {
    if (f.limiteMax === null) {
      return salarioBaseIR >= f.limiteMin
    }
    return salarioBaseIR >= f.limiteMin && salarioBaseIR <= f.limiteMax
  })

  if (!faixa) {
    return {
      salarioBaseIR,
      descontoIRRF: 0,
      aliquotaAplicada: 0,
    }
  }

  const descontoIRRF = Math.max(0, salarioBaseIR * faixa.aliquota - faixa.parcelaDeduzir)

  return {
    salarioBaseIR: Math.max(0, salarioBaseIR),
    descontoIRRF: Math.round(descontoIRRF * 100) / 100,
    aliquotaAplicada: faixa.aliquota * 100,
  }
}

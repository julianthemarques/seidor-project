export interface Funcionario {
  id?: string
  nome: string
  cpf: string
  salarioBruto: number
  descontoPrevidencia: number
  numeroDependentes: number
}

export interface FuncionarioFormData {
  nome: string
  cpf: string
  salarioBruto: string
  descontoPrevidencia: string
  numeroDependentes: string
}


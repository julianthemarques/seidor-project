import type { Funcionario } from '@/types/funcionario'
import { validateCPF } from '@/utils/cpfValidator'
import { capitalizeName } from '@/utils/nameFormatter'
import { z } from 'zod'

const SALARIO_MINIMO = 1412.00

export function createFuncionarioFormSchema(existingFuncionarios: Funcionario[] = []) {
  return z
  .object({
    nome: z
      .string()
      .min(1, 'Nome é obrigatório')
      .min(3, 'Nome deve ter pelo menos 3 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres')
      .refine(
        (nome) => {
          const trimmed = nome.trim()
          const palavras = trimmed.split(/\s+/).filter((p) => p.length > 0)
          return palavras.length >= 2
        },
        'Informe o nome completo (mínimo 2 nomes)'
      )
      .refine(
        (nome) => /^[a-zA-ZÀ-ÿ\s]+$/.test(nome),
        'Nome deve conter apenas letras e espaços'
      )
      .transform((nome) => capitalizeName(nome.trim())),

    cpf: z
      .string()
      .min(1, 'CPF é obrigatório')
      .refine(
        (cpf) => {
          const numbers = cpf.replace(/\D/g, '')
          return numbers.length === 11
        },
        'CPF deve conter 11 dígitos'
      )
      .refine(
        (cpf) => validateCPF(cpf),
        'CPF inválido'
      )
      .refine(
        (cpf) => {
          const cpfNumbers = cpf.replace(/\D/g, '')
          const exists = existingFuncionarios.some(
            (funcionario) => funcionario.cpf.replace(/\D/g, '') === cpfNumbers
          )
          return !exists
        },
        'Este CPF está indisponível'
      ),

    salarioBruto: z
      .string()
      .min(1, 'Salário bruto é obrigatório')
      .refine(
        (value) => {
          const salario = parseFloat(value.replace(/\./g, '').replace(',', '.'))
          return !isNaN(salario) && salario > 0
        },
        'Informe um valor válido maior que zero'
      )
      .refine(
        (value) => {
          const salario = parseFloat(value.replace(/\./g, '').replace(',', '.'))
          return salario >= SALARIO_MINIMO
        },
        `Salário bruto deve ser no mínimo R$ ${SALARIO_MINIMO.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
      )
      .refine(
        (value) => {
          const salario = parseFloat(value.replace(/\./g, '').replace(',', '.'))
          return salario <= 1000000
        },
        'Salário bruto não pode ser maior que R$ 1.000.000,00'
      ),

    descontoPrevidencia: z
      .string()
      .min(1, 'Desconto da previdência é obrigatório')
      .refine(
        (value) => {
          const desconto = parseFloat(value.replace(/\./g, '').replace(',', '.'))
          return !isNaN(desconto) && desconto >= 0
        },
        'Informe um valor válido'
      )
      .refine(
        (value) => {
          const desconto = parseFloat(value.replace(/\./g, '').replace(',', '.'))
          return desconto <= 1000
        },
        'Desconto da previdência não pode ser maior que R$ 1.000,00'
      ),

    numeroDependentes: z
      .string()
      .min(1, 'Número de dependentes é obrigatório')
      .refine(
        (value) => {
          const dependentes = parseInt(value, 10)
          return !isNaN(dependentes) && dependentes >= 0
        },
        'Informe um número válido'
      )
      .refine(
        (value) => {
          const dependentes = parseInt(value, 10)
          return dependentes <= 20
        },
        'Número de dependentes não pode ser maior que 20'
      ),
  })
  .refine(
    (data) => {
      const salario = parseFloat(data.salarioBruto.replace(/\./g, '').replace(',', '.'))
      const desconto = parseFloat(data.descontoPrevidencia.replace(/\./g, '').replace(',', '.'))
      return desconto <= salario
    },
    {
      message: 'Desconto da previdência não pode ser maior que o salário bruto',
      path: ['descontoPrevidencia'],
    }
  )
}

export const funcionarioFormSchema = createFuncionarioFormSchema()

export type FuncionarioFormSchema = z.infer<ReturnType<typeof createFuncionarioFormSchema>>


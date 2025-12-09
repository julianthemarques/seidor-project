import type { Funcionario } from '@/types/funcionario'
import { createContext } from 'react'

export interface FuncionariosContextType {
  funcionarios: Funcionario[]
  isLoading: boolean
  addFuncionario: (funcionario: Funcionario) => Promise<void>
  removeFuncionario: (id: string) => Promise<void>
  updateFuncionario: (id: string, funcionario: Funcionario) => Promise<void>
}

export const FuncionariosContext = createContext<FuncionariosContextType | undefined>(undefined)


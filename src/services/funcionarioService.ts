import type { Funcionario } from '@/types/funcionario'
import { ApiService } from './apiService'
import { LocalStorageService } from './localStorageService'

const API_URL = import.meta.env.VITE_API_URL

export interface IFuncionarioService {
  findAll(): Promise<Funcionario[]>
  findById(id: string): Promise<Funcionario | null>
  create(funcionario: Omit<Funcionario, 'id'>): Promise<Funcionario>
  update(id: string, funcionario: Partial<Funcionario>): Promise<Funcionario>
  delete(id: string): Promise<void>
}

export function getFuncionarioService(): IFuncionarioService {
  if (API_URL) {
    return new ApiService()
  }
  return new LocalStorageService()
}


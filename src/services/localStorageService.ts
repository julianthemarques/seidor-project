import type { Funcionario } from '@/types/funcionario'

const STORAGE_KEY = 'irrf-manager-funcionarios'

export class LocalStorageService {
  findAll(): Promise<Funcionario[]> {
    try {
      const dados = localStorage.getItem(STORAGE_KEY)
      if (dados) {
        return Promise.resolve(JSON.parse(dados))
      }
      return Promise.resolve([])
    } catch (error) {
      console.error('Erro ao carregar do localStorage:', error)
      return Promise.resolve([])
    }
  }

  findById(id: string): Promise<Funcionario | null> {
    return this.findAll().then((funcionarios) => {
      return funcionarios.find((f) => f.id === id) || null
    })
  }

  create(funcionario: Omit<Funcionario, 'id'>): Promise<Funcionario> {
    const novoFuncionario: Funcionario = {
      ...funcionario,
      id: crypto.randomUUID(),
    }

    return this.findAll().then((funcionarios) => {
      const novosFuncionarios = [...funcionarios, novoFuncionario]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(novosFuncionarios))
      return novoFuncionario
    })
  }

  update(id: string, funcionario: Partial<Funcionario>): Promise<Funcionario> {
    return this.findAll().then((funcionarios) => {
      const index = funcionarios.findIndex((f) => f.id === id)
      if (index === -1) {
        throw new Error('Funcionário não encontrado')
      }

      const atualizado = { ...funcionarios[index], ...funcionario, id }
      funcionarios[index] = atualizado
      localStorage.setItem(STORAGE_KEY, JSON.stringify(funcionarios))
      return atualizado
    })
  }

  delete(id: string): Promise<void> {
    return this.findAll().then((funcionarios) => {
      const filtrados = funcionarios.filter((f) => f.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtrados))
    })
  }
}


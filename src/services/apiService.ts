import type { Funcionario } from '@/types/funcionario'

const API_URL = import.meta.env.VITE_API_URL || ''
const STORAGE_KEY = 'irrf-manager-funcionarios'

export class ApiService {
  private async fetchFromStorage(): Promise<Funcionario[]> {
    try {
      const dados = localStorage.getItem(STORAGE_KEY)
      if (dados) {
        return JSON.parse(dados)
      }
      return []
    } catch (error) {
      console.error('Erro ao carregar do localStorage:', error)
      return []
    }
  }

  private async saveToStorage(funcionarios: Funcionario[]): Promise<void> {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(funcionarios))
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error)
      throw error
    }
  }

  private async makeRequest(endpoint: string, options?: RequestInit): Promise<Response> {
    if (!API_URL) {
      throw new Error('API URL não configurada')
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }

    return response
  }

  async findAll(): Promise<Funcionario[]> {
    if (!API_URL) {
      return this.fetchFromStorage()
    }

    try {
      const response = await this.makeRequest('/funcionarios')
      const data = await response.json()
      return Array.isArray(data) ? data : []
    } catch (error) {
      console.error('Erro ao buscar funcionários da API, usando localStorage:', error)
      return this.fetchFromStorage()
    }
  }

  async findById(id: string): Promise<Funcionario | null> {
    if (!API_URL) {
      const funcionarios = await this.fetchFromStorage()
      return funcionarios.find((f) => f.id === id) || null
    }

    try {
      const response = await this.makeRequest(`/funcionarios/${id}`)
      return await response.json()
    } catch (error) {
      console.error('Erro ao buscar funcionário da API, usando localStorage:', error)
      const funcionarios = await this.fetchFromStorage()
      return funcionarios.find((f) => f.id === id) || null
    }
  }

  async create(funcionario: Omit<Funcionario, 'id'>): Promise<Funcionario> {
    const novoFuncionario: Funcionario = {
      ...funcionario,
      id: crypto.randomUUID(),
    }

    if (!API_URL) {
      const funcionarios = await this.fetchFromStorage()
      funcionarios.push(novoFuncionario)
      await this.saveToStorage(funcionarios)
      return novoFuncionario
    }

    try {
      const response = await this.makeRequest('/funcionarios', {
        method: 'POST',
        body: JSON.stringify(novoFuncionario),
      })
      const created = await response.json()
      
      const funcionarios = await this.fetchFromStorage()
      funcionarios.push(created)
      await this.saveToStorage(funcionarios)
      
      return created
    } catch (error) {
      console.error('Erro ao criar funcionário na API, usando localStorage:', error)
      const funcionarios = await this.fetchFromStorage()
      funcionarios.push(novoFuncionario)
      await this.saveToStorage(funcionarios)
      return novoFuncionario
    }
  }

  async update(id: string, funcionario: Partial<Funcionario>): Promise<Funcionario> {
    if (!API_URL) {
      const funcionarios = await this.fetchFromStorage()
      const index = funcionarios.findIndex((f) => f.id === id)
      if (index === -1) {
        throw new Error('Funcionário não encontrado')
      }

      const atualizado = { ...funcionarios[index], ...funcionario, id }
      funcionarios[index] = atualizado
      await this.saveToStorage(funcionarios)
      return atualizado
    }

    try {
      const response = await this.makeRequest(`/funcionarios/${id}`, {
        method: 'PUT',
        body: JSON.stringify(funcionario),
      })
      const updated = await response.json()

      const funcionarios = await this.fetchFromStorage()
      const index = funcionarios.findIndex((f) => f.id === id)
      if (index !== -1) {
        funcionarios[index] = updated
        await this.saveToStorage(funcionarios)
      }

      return updated
    } catch (error) {
      console.error('Erro ao atualizar funcionário na API, usando localStorage:', error)
      const funcionarios = await this.fetchFromStorage()
      const index = funcionarios.findIndex((f) => f.id === id)
      if (index === -1) {
        throw new Error('Funcionário não encontrado')
      }

      const atualizado = { ...funcionarios[index], ...funcionario, id }
      funcionarios[index] = atualizado
      await this.saveToStorage(funcionarios)
      return atualizado
    }
  }

  async delete(id: string): Promise<void> {
    if (!API_URL) {
      const funcionarios = await this.fetchFromStorage()
      const filtrados = funcionarios.filter((f) => f.id !== id)
      await this.saveToStorage(filtrados)
      return
    }

    try {
      await this.makeRequest(`/funcionarios/${id}`, {
        method: 'DELETE',
      })

      const funcionarios = await this.fetchFromStorage()
      const filtrados = funcionarios.filter((f) => f.id !== id)
      await this.saveToStorage(filtrados)
    } catch (error) {
      console.error('Erro ao deletar funcionário na API, usando localStorage:', error)
      const funcionarios = await this.fetchFromStorage()
      const filtrados = funcionarios.filter((f) => f.id !== id)
      await this.saveToStorage(filtrados)
    }
  }
}


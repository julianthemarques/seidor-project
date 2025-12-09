import { FuncionariosContext } from '@/contexts/funcionariosContext'
import { getFuncionarioService } from '@/services/funcionarioService'
import type { Funcionario } from '@/types/funcionario'
import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'

const service = getFuncionarioService()

export function FuncionariosProvider({ children }: { children: ReactNode }) {
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadFuncionarios = async () => {
      try {
        setIsLoading(true)
        const dados = await service.findAll()
        setFuncionarios(dados)
      } catch (error) {
        console.error('Erro ao carregar funcionários:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadFuncionarios()
  }, [])

  const addFuncionario = async (funcionario: Funcionario) => {
    try {
      const novoFuncionario = await service.create({
        nome: funcionario.nome,
        cpf: funcionario.cpf,
        salarioBruto: funcionario.salarioBruto,
        descontoPrevidencia: funcionario.descontoPrevidencia,
        numeroDependentes: funcionario.numeroDependentes,
      })
      setFuncionarios((prev) => [...prev, novoFuncionario])
    } catch (error) {
      console.error('Erro ao adicionar funcionário:', error)
      throw error
    }
  }

  const removeFuncionario = async (id: string) => {
    try {
      await service.delete(id)
      setFuncionarios((prev) => prev.filter((f) => f.id !== id))
    } catch (error) {
      console.error('Erro ao remover funcionário:', error)
      throw error
    }
  }

  const updateFuncionario = async (id: string, funcionario: Funcionario) => {
    try {
      const atualizado = await service.update(id, funcionario)
      setFuncionarios((prev) =>
        prev.map((f) => (f.id === id ? atualizado : f))
      )
    } catch (error) {
      console.error('Erro ao atualizar funcionário:', error)
      throw error
    }
  }

  return (
    <FuncionariosContext.Provider
      value={{
        funcionarios,
        isLoading,
        addFuncionario,
        removeFuncionario,
        updateFuncionario,
      }}
    >
      {children}
    </FuncionariosContext.Provider>
  )
}



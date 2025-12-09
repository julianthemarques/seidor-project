import { FuncionariosContext } from '@/contexts/funcionariosContext'
import { useContext } from 'react'

export function useFuncionarios() {
  const context = useContext(FuncionariosContext)
  if (context === undefined) {
    throw new Error('useFuncionarios deve ser usado dentro de FuncionariosProvider')
  }
  return context
}


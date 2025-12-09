import FuncionarioForm from '@/components/FuncionarioForm'
import { useFuncionarios } from '@/hooks/useFuncionarios'
import type { FuncionarioFormData } from '@/types/funcionario'
import { useNavigate } from 'react-router-dom'

function Cadastro() {
  const navigate = useNavigate()
  const { addFuncionario } = useFuncionarios()

  const handleSubmit = async (data: FuncionarioFormData) => {
    const funcionario = {
      nome: data.nome,
      cpf: data.cpf.replace(/\D/g, ''),
      salarioBruto: parseFloat(data.salarioBruto.replace(/\./g, '').replace(',', '.')),
      descontoPrevidencia: parseFloat(data.descontoPrevidencia.replace(/\./g, '').replace(',', '.')),
      numeroDependentes: parseInt(data.numeroDependentes, 10),
    }
    
    try {
      await addFuncionario(funcionario)
      navigate('/')
    } catch (error) {
      console.error('Erro ao cadastrar funcionário:', error)
    }
  }

  return (
    <FuncionarioForm onSubmit={handleSubmit} />
  )
}

export default Cadastro


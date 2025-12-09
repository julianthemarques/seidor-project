import FuncionarioDetalhesModal from '@/components/FuncionarioDetalhesModal'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useFuncionarios } from '@/hooks/useFuncionarios'
import type { Funcionario } from '@/types/funcionario'
import { calcularIRRF } from '@/utils/irrfCalculator'
import { Search, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

function FuncionariosList() {
  const { funcionarios, isLoading, removeFuncionario } = useFuncionarios()
  const [selectedFuncionario, setSelectedFuncionario] = useState<Funcionario | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredFuncionarios = useMemo(() => {
    if (!searchTerm.trim()) {
      return funcionarios
    }

    // Normaliza o termo de busca (remove acentos e converte para minúsculo)
    const normalizeText = (text: string) => {
      return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
    }

    const normalizedTerm = normalizeText(searchTerm)
    const searchNumbers = normalizedTerm.replace(/\D/g, '')

    return funcionarios.filter((funcionario) => {
      // Normaliza o nome do funcionário
      const normalizedNome = normalizeText(funcionario.nome)
      
      // Busca por CPF (apenas números)
      const cpf = funcionario.cpf.replace(/\D/g, '')
      const matchesCPF = searchNumbers.length > 0 && cpf.includes(searchNumbers)
      
      // Busca por nome completo ou por palavras individuais
      const matchesNome = normalizedTerm.length > 0 && (
        normalizedNome.includes(normalizedTerm) ||
        normalizedNome.split(/\s+/).some((palavra) => palavra.includes(normalizedTerm))
      )
      
      return matchesNome || matchesCPF
    })
  }, [funcionarios, searchTerm])

  const handleDelete = async (id: string | undefined, nome: string) => {
    if (!id) return
    
    if (window.confirm(`Tem certeza que deseja excluir o funcionário "${nome}"?`)) {
      await removeFuncionario(id)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <p className="text-muted-foreground">Carregando funcionários...</p>
      </div>
    )
  }

  if (funcionarios.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Nenhum funcionário cadastrado</CardTitle>
          <CardDescription>
            Comece cadastrando seu primeiro funcionário
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link to="/cadastro">
            <Button>Cadastrar Funcionário</Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Funcionários Cadastrados</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {filteredFuncionarios.length} de {funcionarios.length} {funcionarios.length === 1 ? 'funcionário' : 'funcionários'} cadastrado{funcionarios.length === 1 ? '' : 's'}
          </p>
        </div>
        <Link to="/cadastro">
          <Button>Cadastrar Novo</Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              type="text"
              placeholder="Buscar por nome ou CPF..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-9"
            />
          </div>
        </div>
      </div>

      {filteredFuncionarios.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              Nenhum funcionário encontrado com o termo "{searchTerm}"
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredFuncionarios.map((funcionario) => {
          const calculo = calcularIRRF(
            funcionario.salarioBruto,
            funcionario.descontoPrevidencia,
            funcionario.numeroDependentes
          )

          return (
            <Card key={funcionario.id} className="hover:shadow-lg transition-all duration-200 flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <CardTitle 
                      className="text-lg hover:text-primary transition-colors cursor-pointer truncate"
                      onClick={() => {
                        setSelectedFuncionario(funcionario)
                        setIsModalOpen(true)
                      }}
                      title={funcionario.nome}
                    >
                      {funcionario.nome}
                    </CardTitle>
                    <CardDescription className="mt-1 text-xs">
                      CPF: {funcionario.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Salário Bruto</p>
                    <p className="text-base font-semibold">
                      R$ {funcionario.salarioBruto.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Desconto Previdência</p>
                    <p className="text-base font-semibold">
                      R$ {funcionario.descontoPrevidencia.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Salário Base IR</p>
                    <p className="text-base font-semibold text-blue-600">
                      R$ {calculo.salarioBaseIR.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Desconto IRRF</p>
                    <p className="text-base font-semibold text-red-600">
                      R$ {calculo.descontoIRRF.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    {calculo.aliquotaAplicada > 0 && (
                      <p className="text-xs text-muted-foreground">
                        {calculo.aliquotaAplicada.toFixed(1)}%
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="pt-3 border-t mt-auto">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-muted-foreground">
                        <span className="font-medium">{funcionario.numeroDependentes}</span> dependente{funcionario.numeroDependentes !== 1 ? 's' : ''}
                      </span>
                      {calculo.salarioBaseIR <= 0 && (
                        <span className="text-green-600 font-medium">
                          Isento
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setSelectedFuncionario(funcionario)
                          setIsModalOpen(true)
                        }}
                        className="h-8 text-xs"
                      >
                        Detalhes
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => handleDelete(funcionario.id, funcionario.nome)}
                        className="h-8 px-2"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
        </div>
      )}

      <FuncionarioDetalhesModal
        funcionario={selectedFuncionario}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  )
}

export default FuncionariosList

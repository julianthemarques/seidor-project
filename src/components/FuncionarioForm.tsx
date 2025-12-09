import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { InputCurrency } from '@/components/ui/input-currency'
import { Label } from '@/components/ui/label'
import { useFuncionarios } from '@/hooks/useFuncionarios'
import { createFuncionarioFormSchema, type FuncionarioFormSchema } from '@/schemas/funcionario.schema'
import type { FuncionarioFormData } from '@/types/funcionario'
import { capitalizeName } from '@/utils/nameFormatter'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

interface FuncionarioFormProps {
  onSubmit: (data: FuncionarioFormData) => void
}

function FuncionarioForm({ onSubmit }: FuncionarioFormProps) {
  const { funcionarios } = useFuncionarios()
  const schema = createFuncionarioFormSchema(funcionarios)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FuncionarioFormSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: '',
      cpf: '',
      salarioBruto: '',
      descontoPrevidencia: '',
      numeroDependentes: '',
    },
  })

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length > 11) return value
    
    if (numbers.length <= 3) return numbers
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`
    if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`
    return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`
  }

  const formatCurrency = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers === '') return ''
    const number = parseInt(numbers, 10) / 100
    return number.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  const onFormSubmit = (data: FuncionarioFormSchema) => {
    onSubmit(data as FuncionarioFormData)
    reset()
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Cadastrar Novo Funcionário</CardTitle>
        <CardDescription>
          Preencha os dados do funcionário para realizar o cadastro
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="nome">
              Nome <span className="text-destructive">*</span>
            </Label>
            <Input
              id="nome"
              type="text"
              placeholder="Digite o nome completo"
              {...register('nome', {
                onBlur: (e) => {
                  const capitalized = capitalizeName(e.target.value)
                  setValue('nome', capitalized, { shouldValidate: true })
                },
              })}
              className={errors.nome ? 'border-destructive' : ''}
            />
            {errors.nome && (
              <p className="text-sm text-destructive">{errors.nome.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cpf">
              CPF <span className="text-destructive">*</span>
            </Label>
            <Input
              id="cpf"
              type="text"
              placeholder="000.000.000-00"
              maxLength={14}
              {...register('cpf', {
                onChange: (e) => {
                  const formatted = formatCPF(e.target.value)
                  setValue('cpf', formatted, { shouldValidate: true })
                },
              })}
              className={errors.cpf ? 'border-destructive' : ''}
            />
            {errors.cpf && (
              <p className="text-sm text-destructive">{errors.cpf.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="salarioBruto">
              Salário Bruto <span className="text-destructive">*</span>
            </Label>
            <InputCurrency
              id="salarioBruto"
              type="text"
              placeholder="0,00"
              {...register('salarioBruto', {
                onChange: (e) => {
                  const formatted = formatCurrency(e.target.value)
                  setValue('salarioBruto', formatted, { shouldValidate: true })
                },
              })}
              className={errors.salarioBruto ? 'border-destructive' : ''}
            />
            {errors.salarioBruto && (
              <p className="text-sm text-destructive">{errors.salarioBruto.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="descontoPrevidencia">
              Desconto da Previdência <span className="text-destructive">*</span>
            </Label>
            <InputCurrency
              id="descontoPrevidencia"
              type="text"
              placeholder="0,00"
              {...register('descontoPrevidencia', {
                onChange: (e) => {
                  const formatted = formatCurrency(e.target.value)
                  setValue('descontoPrevidencia', formatted, { shouldValidate: true })
                },
              })}
              className={errors.descontoPrevidencia ? 'border-destructive' : ''}
            />
            {errors.descontoPrevidencia && (
              <p className="text-sm text-destructive">{errors.descontoPrevidencia.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="numeroDependentes">
              Número de Dependentes <span className="text-destructive">*</span>
            </Label>
            <Input
              id="numeroDependentes"
              type="number"
              placeholder="0"
              min="0"
              {...register('numeroDependentes')}
              className={errors.numeroDependentes ? 'border-destructive' : ''}
            />
            {errors.numeroDependentes && (
              <p className="text-sm text-destructive">{errors.numeroDependentes.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => reset()}
            >
              Limpar
            </Button>
            <Button type="submit">
              Cadastrar Funcionário
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default FuncionarioForm


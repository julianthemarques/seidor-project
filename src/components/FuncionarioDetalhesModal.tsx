import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import type { Funcionario } from '@/types/funcionario'
import { calcularIRRF } from '@/utils/irrfCalculator'

const DEDUCAO_POR_DEPENDENTE = 189.59

interface FuncionarioDetalhesModalProps {
  funcionario: Funcionario | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function FuncionarioDetalhesModal({ funcionario, open, onOpenChange }: FuncionarioDetalhesModalProps) {
  if (!funcionario) {
    return null
  }

  const calculo = calcularIRRF(
    funcionario.salarioBruto,
    funcionario.descontoPrevidencia,
    funcionario.numeroDependentes
  )

  const deducaoPorDependente = funcionario.numeroDependentes * DEDUCAO_POR_DEPENDENTE
  const salarioAposDescontos = funcionario.salarioBruto - funcionario.descontoPrevidencia - calculo.descontoIRRF

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{funcionario.nome}</DialogTitle>
          <DialogDescription>
            CPF: {funcionario.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Informações Cadastrais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Nome Completo</p>
                  <p className="text-lg font-semibold">{funcionario.nome}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">CPF</p>
                  <p className="text-lg font-semibold">
                    {funcionario.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Número de Dependentes</p>
                  <p className="text-lg font-semibold">{funcionario.numeroDependentes}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Valores de Entrada</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Salário Bruto</p>
                  <p className="text-2xl font-bold">
                    R$ {funcionario.salarioBruto.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Desconto da Previdência</p>
                  <p className="text-xl font-semibold text-orange-600">
                    - R$ {funcionario.descontoPrevidencia.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Cálculo do IRRF</CardTitle>
                <CardDescription>
                  Detalhamento do cálculo do Imposto de Renda Retido na Fonte
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Salário Bruto</p>
                    <p className="text-xl font-bold">
                      R$ {funcionario.salarioBruto.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground mb-2">(-) Desconto Previdência</p>
                    <p className="text-xl font-bold text-orange-600">
                      - R$ {funcionario.descontoPrevidencia.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      (-) Dedução por Dependente{funcionario.numeroDependentes !== 1 ? 's' : ''} ({funcionario.numeroDependentes} × R$ {DEDUCAO_POR_DEPENDENTE.toLocaleString('pt-BR', { minimumFractionDigits: 2 })})
                    </p>
                    <p className="text-xl font-bold text-orange-600">
                      - R$ {deducaoPorDependente.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-2">(=) Salário Base IR</p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      R$ {calculo.salarioBaseIR.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>

                {calculo.salarioBaseIR > 0 ? (
                  <div className="space-y-4 pt-4 border-t">
                    <div className="p-4 bg-red-50 dark:bg-red-950 rounded-lg border-2 border-red-200 dark:border-red-800">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-sm font-medium text-red-700 dark:text-red-300 mb-1">Desconto IRRF</p>
                          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                            R$ {calculo.descontoIRRF.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-red-700 dark:text-red-300">Alíquota Aplicada</p>
                          <p className="text-xl font-bold text-red-600 dark:text-red-400">
                            {calculo.aliquotaAplicada.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Cálculo: (Salário Base IR × {calculo.aliquotaAplicada.toFixed(1)}%) - Parcela a Deduzir
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border-2 border-green-200 dark:border-green-800">
                    <p className="text-lg font-semibold text-green-700 dark:text-green-300">
                      ✓ Isento de IRRF
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      O salário base para cálculo do IR está abaixo do limite mínimo de tributação.
                    </p>
                  </div>
                )}

                <div className="pt-4 border-t">
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Salário após Descontos</p>
                    <p className="text-3xl font-bold text-primary">
                      R$ {salarioAposDescontos.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Salário Bruto - Desconto da Previdência - Desconto IRRF
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default FuncionarioDetalhesModal


import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="hover:opacity-80 transition-opacity">
            <h1 className="text-2xl font-bold text-foreground">
              IRRF Manager
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Sistema de Gestão de Funcionários e Cálculo de IRRF
            </p>
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              to="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Início
            </Link>
            <Link to="/cadastro">
              <Button>Cadastrar Funcionário</Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header


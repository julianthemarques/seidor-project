import Header from '@/components/Header'
import { FuncionariosProvider } from '@/contexts/FuncionariosContext'
import Cadastro from '@/pages/Cadastro'
import Home from '@/pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <FuncionariosProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cadastro" element={<Cadastro />} />
            </Routes>
          </main>
        </div>
      </FuncionariosProvider>
    </BrowserRouter>
  )
}

export default App

# IRRF Manager

Sistema de gestão de funcionários e cálculo de Imposto de Renda Retido na Fonte (IRRF).

## 🚀 Início Rápido

O sistema funciona **automaticamente com localStorage** sem necessidade de configuração.

```bash
npm install
npm run dev
```

## ⚙️ Configuração (Opcional)

**⚠️ IMPORTANTE: O arquivo `.env` é opcional e só deve ser criado se você quiser conectar a uma API externa ou banco de dados.**

### Usando localStorage (Padrão)

Por padrão, o sistema funciona com localStorage. **Não é necessário criar nenhum arquivo de configuração.**

### Conectando a uma API

Se você quiser conectar a uma API externa:

1. Copie o arquivo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```

2. Configure a URL da API:
   ```env
   VITE_API_URL=https://api.exemplo.com
   ```

3. Reinicie o servidor de desenvolvimento

Para mais detalhes sobre os serviços, consulte `src/services/README.md`.

## 🎣 Hook useFuncionarios

Criado um hook customizado `useFuncionarios` para facilitar o acesso aos dados de funcionários em qualquer componente da aplicação. 

Ao invés de usar `useContext` diretamente em cada componente, você simplesmente chama o hook e tem acesso a todas as funcionalidades:

```typescript
import { useFuncionarios } from '@/hooks/useFuncionarios'

function MeuComponente() {
  const { funcionarios, addFuncionario, removeFuncionario, isLoading } = useFuncionarios()
  
  // Agora você pode usar os dados e funções diretamente
}
```

O hook também garante que você está usando o contexto dentro do provider correto, mostrando um erro claro caso contrário.

## 📦 Contexto de Funcionários

O contexto tem a função de gerenciar o estado global dos funcionários em toda a aplicação. Ele centraliza todas as operações relacionadas a funcionários (adicionar, remover, atualizar, listar) e mantém os dados sincronizados.

**Funcionalidades disponíveis:**
- `funcionarios` - Lista de todos os funcionários cadastrados
- `isLoading` - Indica se os dados estão sendo carregados
- `addFuncionario` - Adiciona um novo funcionário
- `removeFuncionario` - Remove um funcionário pelo ID
- `updateFuncionario` - Atualiza os dados de um funcionário

O contexto é fornecido através do `FuncionariosProvider` que envolve toda a aplicação no arquivo `App.tsx`, garantindo que todos os componentes tenham acesso aos dados de funcionários.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

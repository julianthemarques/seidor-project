# Services - Funcionários

Esta pasta contém os serviços responsáveis pela persistência de dados de funcionários.

## Estrutura

- `localStorageService.ts` - Serviço para persistência em localStorage
- `apiService.ts` - Serviço para consumo de API (com fallback para localStorage)
- `funcionarioService.ts` - Factory que escolhe qual serviço usar baseado na configuração

## Como funciona

**Por padrão, o sistema funciona com localStorage sem necessidade de configuração.**

O sistema verifica a variável de ambiente `VITE_API_URL`:

- **Se `VITE_API_URL` não estiver configurada (padrão)**: Usa `LocalStorageService` diretamente
- **Se `VITE_API_URL` estiver configurada**: Usa `ApiService` que tenta consumir a API, mas mantém sincronização com localStorage

## Configuração (Opcional)

**⚠️ IMPORTANTE: O arquivo `.env` é opcional e só deve ser criado se você quiser conectar a uma API externa ou banco de dados.**

### Usando localStorage (Padrão - Sem configuração)

O sistema funciona automaticamente com localStorage. **Não é necessário criar nenhum arquivo de configuração.**

### Conectando a uma API (Opcional)

Se você quiser conectar a uma API externa ou banco de dados:

1. Copie o arquivo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```

2. Configure a URL da API no arquivo `.env`:
   ```env
   VITE_API_URL=https://api.exemplo.com
   ```

3. Reinicie o servidor de desenvolvimento

**Nota:** Se você não criar o arquivo `.env` ou não definir `VITE_API_URL`, o sistema continuará usando localStorage automaticamente.

## Comportamento do ApiService

O `ApiService` funciona da seguinte forma:

1. Tenta fazer requisições para a API configurada
2. Em caso de erro, faz fallback para localStorage
3. Mantém localStorage sincronizado com as operações da API
4. Garante que os dados sempre estejam disponíveis mesmo se a API falhar

## Endpoints esperados da API

Se você configurar uma API, ela deve implementar os seguintes endpoints:

- `GET /funcionarios` - Lista todos os funcionários
- `GET /funcionarios/:id` - Busca um funcionário por ID
- `POST /funcionarios` - Cria um novo funcionário
- `PUT /funcionarios/:id` - Atualiza um funcionário
- `DELETE /funcionarios/:id` - Remove um funcionário


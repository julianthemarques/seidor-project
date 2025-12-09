# Formato de JSON da API

Este documento descreve o formato de JSON necessário para que a API funcione corretamente quando `VITE_API_URL` estiver configurado.

## Configuração

Para usar a API ao invés do localStorage, configure a variável de ambiente:

```env
VITE_API_URL=https://sua-api.com/api
```

## Estrutura de Dados

### Interface Funcionario

```typescript
interface Funcionario {
  id?: string        // UUID gerado pelo frontend ou backend
  nome: string       // Nome completo do funcionário
  cpf: string        // CPF apenas com números (sem pontos/traços)
  salarioBruto: number           // Valor numérico (ex: 5000.00)
  descontoPrevidencia: number    // Valor numérico (ex: 500.00)
  numeroDependentes: number      // Número inteiro (ex: 2)
}
```

## Endpoints da API

### 1. GET `/funcionarios`

**Descrição:** Retorna a lista completa de funcionários cadastrados.

**Request:**
```
GET {VITE_API_URL}/funcionarios
Headers:
  Content-Type: application/json
```

**Response (200 OK):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nome": "Juliano Lima Marques",
    "cpf": "12345678900",
    "salarioBruto": 5000.00,
    "descontoPrevidencia": 500.00,
    "numeroDependentes": 2
  },
  {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "nome": "Maria Silva Santos",
    "cpf": "98765432100",
    "salarioBruto": 8000.00,
    "descontoPrevidencia": 800.00,
    "numeroDependentes": 1
  }
]
```

**Nota:** Se a API retornar um objeto ao invés de array, o sistema tentará converter. O ideal é retornar sempre um array, mesmo que vazio `[]`.

---

### 2. GET `/funcionarios/{id}`

**Descrição:** Retorna um funcionário específico pelo ID.

**Request:**
```
GET {VITE_API_URL}/funcionarios/550e8400-e29b-41d4-a716-446655440000
Headers:
  Content-Type: application/json
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "nome": "Juliano Lima Marques",
  "cpf": "12345678900",
  "salarioBruto": 5000.00,
  "descontoPrevidencia": 500.00,
  "numeroDependentes": 2
}
```

**Response (404 Not Found):**
```json
{
  "error": "Funcionário não encontrado"
}
```

---

### 3. POST `/funcionarios`

**Descrição:** Cria um novo funcionário.

**Request:**
```
POST {VITE_API_URL}/funcionarios
Headers:
  Content-Type: application/json

Body:
{
  "id": "550e8400-e29b-41d4-a716-446655440000",  // Gerado pelo frontend
  "nome": "Juliano Lima Marques",
  "cpf": "12345678900",
  "salarioBruto": 5000.00,
  "descontoPrevidencia": 500.00,
  "numeroDependentes": 2
}
```

**Response (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "nome": "Juliano Lima Marques",
  "cpf": "12345678900",
  "salarioBruto": 5000.00,
  "descontoPrevidencia": 500.00,
  "numeroDependentes": 2
}
```

**Nota:** O frontend envia o `id` gerado com `crypto.randomUUID()`, mas a API pode gerar seu próprio ID e retorná-lo. O frontend usará o ID retornado pela API.

---

### 4. PUT `/funcionarios/{id}`

**Descrição:** Atualiza um funcionário existente.

**Request:**
```
PUT {VITE_API_URL}/funcionarios/550e8400-e29b-41d4-a716-446655440000
Headers:
  Content-Type: application/json

Body:
{
  "nome": "Juliano Lima Marques Atualizado",
  "cpf": "12345678900",
  "salarioBruto": 6000.00,
  "descontoPrevidencia": 600.00,
  "numeroDependentes": 3
}
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "nome": "Juliano Lima Marques Atualizado",
  "cpf": "12345678900",
  "salarioBruto": 6000.00,
  "descontoPrevidencia": 600.00,
  "numeroDependentes": 3
}
```

**Nota:** O body pode conter apenas os campos que serão atualizados (Partial<Funcionario>).

---

### 5. DELETE `/funcionarios/{id}`

**Descrição:** Remove um funcionário.

**Request:**
```
DELETE {VITE_API_URL}/funcionarios/550e8400-e29b-41d4-a716-446655440000
Headers:
  Content-Type: application/json
```

**Response (200 OK ou 204 No Content):**
```json
{}
```

ou sem body (204 No Content)

---

## Exemplo Completo de Resposta

### Lista de Funcionários (GET /funcionarios)

```json
[
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "nome": "João da Silva",
    "cpf": "12345678901",
    "salarioBruto": 5000.00,
    "descontoPrevidencia": 500.00,
    "numeroDependentes": 2
  },
  {
    "id": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    "nome": "Maria Santos",
    "cpf": "98765432109",
    "salarioBruto": 8000.00,
    "descontoPrevidencia": 800.00,
    "numeroDependentes": 1
  }
]
```

## Tratamento de Erros

Se a API retornar um erro (status diferente de 2xx), o sistema automaticamente fará fallback para localStorage. Os erros são logados no console.

**Status HTTP esperados:**
- `200 OK` - Sucesso (GET, PUT)
- `201 Created` - Criado com sucesso (POST)
- `204 No Content` - Deletado com sucesso (DELETE)
- `404 Not Found` - Recurso não encontrado
- `400 Bad Request` - Dados inválidos
- `500 Internal Server Error` - Erro no servidor

## Observações Importantes

1. **CPF:** O frontend envia e espera receber CPF apenas com números (sem pontos ou traços)
2. **Valores numéricos:** Todos os valores monetários e numéricos devem ser números, não strings
3. **ID:** O campo `id` é opcional na interface, mas recomendado para operações de atualização e exclusão
4. **Fallback:** Se a API falhar, o sistema automaticamente usa localStorage como backup
5. **Content-Type:** Todas as requisições devem usar `Content-Type: application/json`

## Exemplo de Implementação (Node.js/Express)

```javascript
// GET /funcionarios
app.get('/api/funcionarios', (req, res) => {
  res.json([
    {
      id: "550e8400-e29b-41d4-a716-446655440000",
      nome: "Juliano Lima Marques",
      cpf: "12345678900",
      salarioBruto: 5000.00,
      descontoPrevidencia: 500.00,
      numeroDependentes: 2
    }
  ]);
});

// POST /funcionarios
app.post('/api/funcionarios', (req, res) => {
  const funcionario = {
    id: req.body.id || generateUUID(),
    ...req.body
  };
  // Salvar no banco de dados
  res.status(201).json(funcionario);
});

// PUT /funcionarios/:id
app.put('/api/funcionarios/:id', (req, res) => {
  const { id } = req.params;
  const updated = { id, ...req.body };
  // Atualizar no banco de dados
  res.json(updated);
});

// DELETE /funcionarios/:id
app.delete('/api/funcionarios/:id', (req, res) => {
  const { id } = req.params;
  // Deletar do banco de dados
  res.status(204).send();
});
```


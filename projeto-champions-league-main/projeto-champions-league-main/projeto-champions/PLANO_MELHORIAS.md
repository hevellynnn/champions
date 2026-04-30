# Plano de Melhorias — Projeto Champions API

## Resumo do Projeto Atual
API REST com Node.js + TypeScript + Express, gerenciando jogadores (em memória) e clubes (JSON em disco).

## Problemas / Oportunidades Identificadas
1. **Jogadores não persistem**: dados ficam apenas em memória (array hardcoded). Ao reiniciar o servidor, tudo volta ao original.
2. **CORS configurado mas não aplicado**: `corsOptions` existe mas é ignorado.
3. **Sem validação de entrada**: POST/PATCH aceitam qualquer corpo, podendo causar erros ou dados inconsistentes.
4. **Sem tratamento de erros**: não há `try/catch` nem middleware de erro. Exceções não tratadas derrubam o servidor.
5. **IDs não gerados automaticamente**: ao criar jogador, se não enviar ID ou enviar duplicado, causa conflitos.
6. **API de Clubes incompleta**: só possui GET. Faltam POST, PUT, DELETE.
7. **Sem rota 404**: requisições para rotas inexistentes não retornam erro apropriado.
8. **Sem logs**: não há registro das requisições recebidas.
9. **Sem documentação/README**: dificulta a correção/entendimento do professor.
10. **Tipagem inconsistente**: alguns retornos usam `any` ou não aproveitam as interfaces criadas.

---

## Plano de Implementação (por arquivo)

### 1. `src/app.ts`
- Aplicar corretamente as configurações do `corsOptions`.
- Adicionar middleware de log simples (`morgan` ou função própria).
- Adicionar middleware de tratamento de erro global (captura exceções e retorna 500).
- Adicionar handler para rotas não encontradas (404).

### 2. `src/routes.ts`
- Complementar rotas de clubes: `POST`, `PUT`, `DELETE`.
- Adicionar validação de ID numérico nas rotas com parâmetro (`:id`).

### 3. `src/controllers/players-controller.ts`
- Adicionar `try/catch` em todas as funções.
- Validar se o ID é um número válido antes de passar para o service.
- Tratar corpo da requisição vazio ou inválido.

### 4. `src/controllers/clubs-controller.ts`
- Criar funções para POST, PUT, DELETE de clubes.
- Adicionar `try/catch`.

### 5. `src/services/players-service.ts`
- Gerar ID automaticamente ao criar jogador (baseado no maior ID existente + 1).
- Validar campos obrigatórios antes de inserir.
- Adicionar tratamento de erro nas operações.
- Retornar mensagens mais descritivas.

### 6. `src/services/clubs-service.ts`
- Criar funções para CRUD completo de clubes.
- Validar duplicidade de nomes ao criar/atualizar.

### 7. `src/repositories/players-repository.ts`
- Salvar e ler jogadores de `src/data/players.json` (persistência em arquivo, igual aos clubes).
- Garantir que o arquivo seja criado se não existir.
- Manter o array como cache, mas sincronizar com o arquivo em cada operação.

### 8. `src/repositories/clubs-repository.ts`
- Complementar com funções de escrita (`insert`, `update`, `delete`) que salvam no JSON.

### 9. `src/utils/http-helper.ts`
- Adicionar resposta `notFound()` (404).
- Adicionar resposta `internalError()` (500).
- Padronizar todas as respostas.

### 10. Novo arquivo: `src/middlewares/`
- Criar `error-handler.ts`: middleware global de erro.
- Criar `validate-id.ts`: middleware para garantir que `:id` seja número.

### 11. Novo arquivo: `README.md`
- Descrição do projeto.
- Tecnologias usadas.
- Como instalar e rodar.
- Lista de endpoints com exemplos de requisição/resposta.

### 12. `package.json`
- Adicionar script `start` simples para facilitar execução.
- Instalar `morgan` (logs) ou manter sem dependências extras usando middleware próprio.

---

## Dependências Adicionais Necessárias
Nenhuma obrigatória — podemos manter apenas Express + Cors + TypeScript. Caso queira logs elegantes, podemos adicionar `morgan` (opcional).

---

## Critérios de Aceitação
- [ ] Jogadores persistem em arquivo JSON.
- [ ] Clubes possuem CRUD completo.
- [ ] CORS aplicado corretamente.
- [ ] Erros retornam status code apropriado (400, 404, 500) sem derrubar o servidor.
- [ ] IDs gerados automaticamente.
- [ ] README documentado.
- [ ] Logs de requisições no console.
- [ ] Rota 404 funcional.


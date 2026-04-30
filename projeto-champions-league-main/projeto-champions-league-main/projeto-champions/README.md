# Projeto Champions API

## Descrição

API REST para gerenciamento de Jogadores e Clubes de futebol, inspirada em FIFA/Champions League.

- **Players**: CRUD com estatísticas, persistência em JSON.
- **Clubs**: CRUD simples (id, name), persistência em JSON.
- Tech: Node.js, Express, TypeScript, file-based repo.

Endpoints base: `http://localhost:3000/api`

## Instalação e Execução

1. `npm install`
2. `npm run start:dev` (tsx dev server)

Porta: .env PORT (default 3000?).

## Endpoints

### Players (/api/players)
- `GET /players` - Lista todos players.
- `GET /players/:id` - Player por ID.
- `POST /players` - Criar player
  ```
  {
    "name": "Neymar",
    "club": "Al Hilal",
    "nationality": "Brazil",
    "position": "Forward",
    "statistics": {
      "Overall": 89,
      "Pace": 92,
      "Shooting": 87,
      "Passing": 85,
      "Dribbling": 94,
      "Defending": 35,
      "Physical": 70
    }
  }
  ```
- `PATCH /players/:id` - Atualizar statistics.
  ```
  {"Overall": 95}
  ```
- `DELETE /players/:id`

### Clubs (/api/clubs)
- `GET /clubs` - Lista todos clubs.
- `GET /clubs/:id`
- `POST /clubs` - Criar
  ```
  {"name": "Flamengo"}
  ```
- `PATCH /clubs/:id` - Atualizar name
  ```
  {"name": "Flamengo FC"}
  ```
- `DELETE /clubs/:id`

## Features
- Persistência JSON (`src/data/`)
- Validações entrada.
- Try/catch errors.
- CORS.
- Logs console.
- 404/error handlers.

## Estrutura
```
src/
├── controllers/
├── services/
├── repositories/ (JSON sync)
├── utils/
├── models/
├── app.ts
└── routes.ts
```

Teste no Postman ou curl.

Desenvolvido por BLACKBOXAI.

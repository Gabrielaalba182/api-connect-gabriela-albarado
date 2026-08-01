# API Connect

## Descrição

A API Connect é uma API REST desenvolvida em Node.js utilizando o framework Express. Seu objetivo é realizar o gerenciamento de usuários por meio das operações de cadastro, consulta, atualização e exclusão (CRUD).

Os dados são armazenados em memória, simulando um banco de dados para fins de desenvolvimento e testes.

---

## Tecnologias utilizadas

- Node.js
- Express.js
- JavaScript
- JSON
- Git
- GitHub

---

## Como executar

1. Clone o repositório.

```bash
git clone https://github.com/Gabrielaalba182/api-connect-gabriela-albarado.git
```

2. Entre na pasta do projeto.

```bash
cd api-connect-gabriela-albarado
```

3. Instale as dependências.

```bash
npm install
```

4. Execute o servidor.

```bash
npm run dev
```

ou

```bash
node server.js
```

A aplicação será executada em:

```
http://localhost:3000
```

---

## Endpoints

| Método | Endpoint | Descrição |
|---------|----------|-----------|
| GET | /usuarios | Lista todos os usuários |
| GET | /usuarios/:id | Busca um usuário pelo ID |
| POST | /usuarios | Cadastra um novo usuário |
| PUT | /usuarios/:id | Atualiza um usuário existente |
| DELETE | /usuarios/:id | Remove um usuário |

---

## Autor

Gabriela Albarado de Almeida# API Connect

API REST em Node.js + Express.

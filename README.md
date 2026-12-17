# 🍒 Cherry Library — Backend

API RESTful para gerenciamento de biblioteca pessoal, acompanhamento de leituras, estantes personalizadas e autenticação de usuários do sistema **Cherry Library**.

> **Status do projeto:** Em desenvolvimento. Estrutura inicial completamente implementada.

## ✨ Funcionalidades

- **Autenticação & Usuários (`auth` / `users`):** Cadastro, login e gerenciamento de perfil (nome, e-mail e avatar).
- **Gerenciamento de Livros (`books`):** CRUD de obras com status de leitura, progresso de páginas, avaliação, tags de gênero, datas e anotações pessoais.
- **Estantes Personalizadas (`shelves`):** Criação e organização de listas temáticas com relacionamento N:N entre livros e estantes.

## 🛠️ Tecnologias Utilizadas

- [NestJS](https://nestjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Prisma ORM](https://www.prisma.io/) (v7)
- [PostgreSQL](https://www.postgresql.org/)


## 🚀 Como Executar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)
- [PostgreSQL](https://www.postgresql.org/) em execução localmente ou via Docker

### Passo a passo

1. **Clone o repositório e acesse a pasta do backend:**
   ```bash
   git clone <url-do-seu-repositorio>
   cd cherry-library/cherry-backend
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz de `cherry-backend` com os dados de conexão do seu banco e configure as variáveis de ambiente:
   ```env
   DATABASE_URL="postgresql://usuario:senha@localhost:5432/cherry-library?schema=public"
   SECRET_KEY=
   SMTP_HOST=
   SMTP_PORT=
   SMTP_SECURE=
   SMTP_USER=
   SMTP_PASS=
   MAIL_FROM_NAME=
   MAIL_FROM_ADDRESS=
   FRONTEND_URL=
   RABBITMQ_URL=
   ```

4. **Execute as migrations e gere o Prisma Client:**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Inicie o servidor em modo de desenvolvimento:**
   ```bash
   npm run start:dev
   ```
   A API estará disponível em `http://localhost:3000`.

## 🔮 Próximos Passos

- [X] Implementar regras de negócio nos services (`Users`, `Books` e `Shelves`)
- [X] Configurar hash de senhas (`bcrypt`) e autenticação JWT (`@nestjs/jwt` + `passport`)
- [X] Proteger rotas privadas com `JwtAuthGuard` vinculando os dados ao usuário autenticado
- [X] Habilitar CORS e integrar os endpoints com o frontend em Quasar (`cherry-frontend`)
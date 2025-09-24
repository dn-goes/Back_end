# 🚀 Gestor de Tarefas com NestJS e MySQL

Bem-vindo ao backend de gerenciamento de tarefas! Este projeto oferece uma API completa para organizar suas tarefas, com um sistema robusto de autenticação de usuários, roles (usuário/admin) e operações CRUD.

---

## 🌟 Funcionalidades

* **Autenticação JWT:** Acesso seguro com tokens de autenticação.
* **Controle de Acesso:** Permissões diferenciadas para usuários e administradores.
* **CRUD de Tarefas:** Crie, liste, edite e delete tarefas.
* **Tecnologias Modernas:** Construído com NestJS, TypeORM e MySQL.

---

## ⚙️ Configuração Local

O projeto utiliza um banco de dados MySQL. Antes de rodar, certifique-se de que ele esteja instalado e crie o banco com as seguintes configurações:

**Detalhes do Banco de Dados:**

* **Host:** `localhost`
* **Porta:** `3306`
* **Usuário:** `root`
* **Senha:** `1234`
* **Database:** `todo_db`

**Comando para criar o banco:**

```sql
CREATE DATABASE IF NOT EXISTS todo_db;
⚡ Como Rodar o Projeto
Siga estes passos para colocar a API no ar:

Instale as dependências:

Bash

npm install
Execute as migrations para criar as tabelas (opcional):

Bash

npm run migration:run
Inicie o servidor em modo de desenvolvimento:

Bash

npm run start:dev
🗺️ Endpoints da API
Aqui estão os principais endpoints para interagir com a API. Para os endpoints protegidos, lembre-se de incluir o token JWT no header Authorization como Bearer Token.

Autenticação e Usuários
POST /users - Cria um novo usuário.

POST /auth/login - Faz o login e retorna o token JWT.

Tarefas
POST /tasks - Cria uma nova tarefa. (🔒 Protegido)

GET /tasks - Lista as tarefas do usuário logado. (🔒 Protegido)

GET /tasks/all - Lista todas as tarefas do sistema. (🛡️ Apenas para Admin)

🔑 Segurança
O projeto utiliza a chave secreta padrão SUPER_SECRET_KEY para o JWT. É altamente recomendável que você a altere para um valor seguro antes de implantar em um ambiente de produção.

🧑‍💻 Desenvolvido por
Daniel Goes

Gulitti Alvez


# ⚙️ Device Manager

Sistema completo de **gerenciamento de dispositivos** com backend em **Node.js + Express + Sequelize (MySQL)**, frontend em **Vue 3 + Vite**, e integração em tempo real via **Socket.IO**.

O projeto permite cadastrar, listar e alterar o status de dispositivos em tempo real, com banco de dados totalmente gerenciado via Docker.

---

## 🧩 Estrutura do Projeto

```
device-manager/
├── backend/              # API Node + Express + Sequelize
│   ├── src/
│   ├── package.json
│   └── .env
├── frontend/             # Aplicação Vue 3 + Vite
│   ├── src/
│   └── package.json
├── docker-compose.yml    # MySQL + Adminer
├── package.json          # Scripts unificados (raiz)
└── README.md
```

---

## 🚀 Requisitos

- **Node.js** 18+
- **npm** 9+
- **Docker** e **Docker Compose** instalados e funcionando

---

## ⚙️ Configuração do Backend

Crie o arquivo `.env` dentro da pasta `backend/`:

```env
NODE_ENV=development
PORT=3000

DB_DIALECT=mysql
DB_HOST=127.0.0.1
DB_PORT=3307
DB_NAME=device_manager
DB_USER=dev
DB_PASS=dev
```

💡 Caso o backend futuramente rode dentro do Docker, altere:

```env
DB_HOST=mysql
DB_PORT=3306
```

---

## 🐳 Subindo o Banco de Dados com Docker

Na **raiz do projeto**, execute:

```bash
docker compose up -d
```

Esse comando sobe dois serviços:

| Serviço     | Porta  | Descrição                            |
| ----------- | ------ | ------------------------------------ |
| **MySQL**   | `3307` | Banco de dados principal             |
| **Adminer** | `8080` | Interface web para consultar o banco |

Acesse o Adminer em:  
👉 [http://localhost:8080](http://localhost:8080)

Use as credenciais:

```
Servidor: mysql
Usuário: dev
Senha: dev
Base de dados: device_manager
```

---

## 💻 Instalando as Dependências

### Instalar tudo de uma vez:

```bash
npm install --prefix backend
npm install --prefix frontend
```

Ou, se preferir:

```bash
cd backend && npm install
cd ../frontend && npm install
```

---

## 🧠 Executando o Projeto Completo

A partir da **raiz do projeto** (`device-manager/`):

```bash
npm run dev
```

Isso executa **frontend e backend ao mesmo tempo** usando `concurrently`.

- 🌐 **Frontend:** http://localhost:5173
- ⚙️ **Backend API:** http://localhost:3000/api

O backend conecta automaticamente ao banco MySQL do Docker.

---

## 🧪 Rodando os Testes

Dentro da pasta `backend/`:

```bash
npm run test
```

Os testes utilizam **Jest** e cobrem:

- Regras de negócio (service)
- Controle de dispositivos
- Comunicação em tempo real (Socket.IO)

---

## 🧰 Scripts principais

| Comando                  | Local   | Descrição                                 |
| ------------------------ | ------- | ----------------------------------------- |
| `npm run dev`            | raiz    | Inicia backend e frontend simultaneamente |
| `npm run test`           | backend | Executa testes unitários                  |
| `docker compose up -d`   | raiz    | Sobe MySQL + Adminer                      |
| `docker compose down -v` | raiz    | Remove containers e volumes do banco      |

---

## ⚡ Tecnologias Principais

### 🔹 Backend

- **Node.js + Express**
- **Sequelize ORM**
- **MySQL 8 (Docker)**
- **Socket.IO** (atualização em tempo real)
- **Jest** (testes unitários)
- **TypeScript**

### 🔹 Frontend

- **Vue 3 (Composition API)**
- **Vite**
- **Socket.IO Client**
- **TypeScript**

---

## 🧩 Estrutura do Banco de Dados

Tabela `devices`:

| Campo        | Tipo                       | Descrição           |
| ------------ | -------------------------- | ------------------- |
| `id`         | INT (PK)                   | Identificador único |
| `name`       | VARCHAR(100)               | Nome do dispositivo |
| `mac`        | VARCHAR(32)                | Endereço MAC        |
| `status`     | ENUM('ACTIVE', 'INACTIVE') | Estado atual        |
| `created_at` | DATETIME                   | Data de criação     |

---

## 🔄 Fluxo de Comunicação

1. O **frontend** envia um novo dispositivo via `POST /api/devices`.
2. O **backend** salva no banco e envia o evento `device:created` via Socket.IO.
3. Todos os clientes conectados recebem o novo dispositivo em tempo real.
4. Ao clicar em “Toggle Status”, o frontend emite `toggle-device` via WebSocket.
5. O **backend** alterna o status (`ACTIVE` ↔ `INACTIVE`) e emite `device:status` para atualizar a lista em todos os clientes.

---

## 🧼 Limpeza e Reset do Ambiente

Para remover containers, volumes e imagens:

```bash
docker compose down -v
```

Isso apaga todos os dados do banco e recria um ambiente limpo.

---

## 📁 Estrutura de Pastas (Backend Simplificada)

```
src/
├── app.ts
├── server.ts
├── config/
│   ├── db.ts
│   └── env.ts
├── core/
│   ├── errors/
│   └── middlewares/
├── modules/
│   └── devices/
│       ├── device.controller.ts
│       ├── device.service.ts
│       ├── device.model.ts
│       ├── device.routes.ts
│       └── device.validators.ts
└── tests/
    ├── unit/
    └── socket/
```

---

## ✅ Pronto!

Agora o sistema está completo — com:

- Backend (Express + Sequelize)
- Frontend (Vue 3 + Vite)
- Banco de dados (MySQL via Docker)
- Atualizações em tempo real (Socket.IO)
- Testes automatizados (Jest)

Execute tudo com:

```bash
docker compose up -d
npm run dev
```

E acesse:

- **Frontend:** http://localhost:5173
- **Adminer:** http://localhost:8080
- **Backend API:** http://localhost:3000/api

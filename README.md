# 🚀 Kanban Tech Project

Um gerenciador de tarefas estilo Kanban moderno e responsivo, desenvolvido com **React**, **TypeScript** e **Radix UI**. O projeto apresenta uma interface "Tech" em Dark Mode, ideal para quem busca produtividade com estilo.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![Radix UI](https://img.shields.io/badge/Radix%20UI-Themes-black)

## ✨ Funcionalidades

- **📋 Gestão de Tarefas:** Crie, visualize, atualize e exclua tarefas.
- **🔄 Fluxo Kanban:** Organize tarefas em colunas: *Para Fazer*, *Em Progresso* e *Concluídas*.
- **🎨 UI Moderna:** Interface Dark Mode polida com **Radix Themes**, ícones e efeitos visuais.
- **⚡ Validação de Dados:** Formulários seguros com **Zod**.
- **🌐 Integração API:** Conectado a um back-end simulado com **JSON Server**.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React, TypeScript, Vite
- **Estilização:** Radix UI (Themes, Icons), CSS Modules
- **Gerenciamento de Estado:** React Context API
- **Validação:** Zod
- **Backend (Simulado):** JSON Server

## 🚀 Como Executar o Projeto

Siga os passos abaixo para rodar o projeto localmente.

### Pré-requisitos

- Node.js instalado (versão 18 ou superior recomendada).

### Passo a Passo

1.  **Clone o repositório (ou baixe os arquivos):**
    Certifique-se de estar na pasta raiz do projeto.

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as Variáveis de Ambiente:**
    Verifique se o arquivo `.env.local` existe na raiz com o seguinte conteúdo:
    ```env
    VITE_API_URL=http://localhost:3001
    ```

4.  **Inicie o Servidor Back-end (JSON Server):**
    Abra um terminal e execute:
    ```bash
    npm run server
    ```
    *O servidor rodará na porta **3001**.*

5.  **Inicie o Servidor Front-end (Vite):**
    Abra **outro** terminal e execute:
    ```bash
    npm run dev
    ```
    *A aplicação estará disponível em `http://localhost:5173` (ou outra porta indicada no terminal).*

## 📂 Estrutura do Projeto

- **`src/Components`**: Componentes de UI (Board, Card, Formulários).
- **`src/contexts`**: Gerenciamento de estado global (`TasksContext`).
- **`src/services`**: Integração com a API (`api.ts`).
- **`src/Entities`**: Definições de Tipos TypeScript (`Task.ts`).
- **`db.json`**: Banco de dados do JSON Server.

## 📝 Scripts Disponíveis

- `npm run dev`: Inicia o ambiente de desenvolvimento.
- `npm run server`: Inicia o JSON Server (Back-end simulado).
- `npm run build`: Compila o projeto para produção.
- `npm run lint`: Executa a verificação de código (ESLint).

---

Desenvolvido com 💜 durante o curso Fullstack OneBitCode.

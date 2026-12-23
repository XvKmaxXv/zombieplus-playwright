# Zombie Plus: testes E2E com Playwright

![Banner do curso Playwright Zombie Edition](https://raw.githubusercontent.com/qaxperience/thumbnails/main/playwright-zombie.png)

![E2E Tests](https://github.com/XvKmaxXv/zombieplus-playwright/actions/workflows/e2e-tests.yml/badge.svg?branch=main)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Faker](https://img.shields.io/badge/Faker-0F172A?style=flat-square)

Automação de **testes E2E** com Playwright para o Zombie Plus, uma plataforma de streaming de filmes e séries de zumbi, com fila de espera para o público e painel administrativo do catálogo.

> Projeto de estudo desenvolvido no curso **[Playwright Zombie Edition](https://www.udemy.com/course/playwright-zombie/)** (Udemy / QAx). A aplicação testada (pasta `apps/`), de autoria de Fernando Papito, e a base do projeto vêm do curso; a automação foi feita por mim.

## Sumário

- [Stack](#stack)
- [Cenários cobertos](#cenários-cobertos)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como rodar](#como-rodar)
- [CI/CD](#cicd)
- [Boas práticas aplicadas](#boas-práticas-aplicadas)

## Stack

| Ferramenta | Uso |
| --- | --- |
| Playwright | Testes E2E em Chromium, Firefox e WebKit, e preparação dos dados via API |
| JavaScript | Linguagem dos testes |
| PostgreSQL (`pg`) | Limpeza da massa direto no banco |
| Faker | Geração de massa de dados |
| Docker | Banco de dados da aplicação |
| dotenv | Configuração por variáveis de ambiente |

## Cenários cobertos

**22 testes E2E**, cada um executado nos 3 navegadores.

| Funcionalidade | Testes | Cenários |
| --- | --- | --- |
| Fila de espera (leads) | 6 | Cadastro com sucesso · e-mail já cadastrado · e-mail inválido · campos obrigatórios |
| Login do administrador | 6 | Login com sucesso · senha incorreta · e-mail não cadastrado · campos obrigatórios |
| Filmes | 5 | Cadastro · remoção · título duplicado · campos obrigatórios · busca |
| Séries | 5 | Cadastro · remoção · título duplicado · campos obrigatórios · busca |

Cada teste tem um ID como tag: `@LED` (fila de espera), `@LOG` (login), `@MOV` (filmes) e `@SER` (séries), seguidos de 4 dígitos.

## Estrutura do projeto

```
zombieplus-playwright/
├── apps/                  # Aplicação do curso
│   ├── api/               # API (Node.js, porta 3333)
│   └── web/               # Front-end (porta 3000)
├── tests/
│   ├── e2e/               # Specs: leads, login, filmes e séries
│   └── support/
│       ├── actions/       # Ações por página
│       ├── api/           # Preparação de dados via API
│       ├── fixtures/      # Massa de dados e capas
│       ├── database.js    # Acesso ao PostgreSQL
│       └── index.js       # Fixtures do Playwright
├── .github/workflows/     # Pipeline de CI
├── docker-compose.yml     # Banco de dados
├── .env.example
└── playwright.config.js
```

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 22.13 ou superior
- [Yarn](https://yarnpkg.com/)
- [Docker](https://www.docker.com/) com Docker Compose

### Instalação

```bash
git clone https://github.com/XvKmaxXv/zombieplus-playwright.git
cd zombieplus-playwright
yarn install
yarn --cwd apps/api install
yarn --cwd apps/web install
yarn playwright install
cp .env.example .env
cp apps/api/.env.example apps/api/.env
```

### Testes

O banco sobe com Docker. A API e o front sobem sozinhos, pelo próprio Playwright.

```bash
# Subir o banco e criar as tabelas
yarn db:up
yarn db:reset

# Todos os testes, nos 3 navegadores
yarn test

# Um navegador
yarn test --project=chromium

# Uma funcionalidade
yarn test tests/e2e/movies.spec.js

# Um cenário pelo ID
yarn test --grep @MOV0001

# Abrir o relatório HTML
yarn report

# Derrubar o banco
yarn db:down
```

Para usar a aplicação manualmente, rode `yarn api` e `yarn web` em terminais separados e abra `http://localhost:3000`.

### Variáveis de ambiente

| Variável | Descrição | Exemplo |
| --- | --- | --- |
| `BASE_URL` | URL do front | `http://localhost:3000` |
| `BASE_API` | URL da API | `http://localhost:3333` |
| `DB_HOST` | Endereço do banco | `localhost` |
| `DB_PORT` | Porta do banco | `5432` |
| `DB_DATABASE` | Nome do banco | `zombieplus` |
| `DB_USER` | Usuário do banco | `postgres` |
| `DB_PASSWORD` | Senha do banco local | `pwd123` |
| `ADMIN_EMAIL` | E-mail do administrador de treino | `admin@zombieplus.com` |
| `ADMIN_PASSWORD` | Senha do administrador de treino | `pwd123` |

## CI/CD

Os testes rodam no **GitHub Actions** a cada push e pull request na `main`: o workflow sobe o banco com Docker, cria as tabelas, inicia a API e o front e executa a suíte nos 3 navegadores. Também dá para rodar manualmente, escolhendo o navegador. O relatório HTML fica disponível como artefato de cada execução, na aba **Actions**.

## Boas práticas aplicadas

- **Ações por página** (`support/actions/`): os testes chamam `page.movies.create()` em vez de repetir locators
- **Fixtures do Playwright** que entregam as páginas e a API prontas em cada teste
- **Preparação via API**: os filmes, séries e leads de que o cenário precisa já existem antes de abrir a tela
- **Limpeza direto no PostgreSQL**, com consultas parametrizadas, para a suíte poder rodar várias vezes
- **Verificação do efeito, não só da mensagem**: depois de remover, o teste confere que o item saiu da lista
- **Massa de dados centralizada** em JSON, e Faker para os leads
- **IDs como tag**, para rodar um cenário pelo ID sem mudar o título
- **Execução em 3 navegadores**, com banco, API e front reais, sem mock
- URLs, banco e login de treino fora do código, em variáveis de ambiente

---

Feito por **Matheus Peyerl** · [LinkedIn](https://www.linkedin.com/in/matheus-peyerl) · [GitHub](https://github.com/XvKmaxXv)

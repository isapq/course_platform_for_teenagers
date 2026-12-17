# 🐙 Lemida — Plataforma educacional para adolescentes

<p align="center">
  <img src="apps/lemida-app/public/images/lemida_sem_fundo.svg" width="280" alt="Logotipo da Lemida" />
</p>

<p align="center">
  <strong>Aprendizagem estruturada em fases, etapas e lições interativas.</strong>
  <br />
  Uma plataforma educacional em desenvolvimento, com frontend e API organizados em um monorepo TypeScript.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-em%20desenvolvimento-orange?style=flat-square" alt="Status: em desenvolvimento" />
  <img src="https://img.shields.io/badge/TypeScript-frontend%20%26%20backend-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript no frontend e backend" />
  <img src="https://img.shields.io/badge/monorepo-pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white" alt="Monorepo com pnpm" />
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,materialui,nodejs,express,postgres,prisma,supabase,pnpm&theme=dark" alt="Tecnologias utilizadas no Lemida" />
</p>

> **Status do projeto:** em desenvolvimento. A plataforma ainda não está pronta para produção. Consulte a seção [Estado atual](#estado-atual) antes de executar ou avaliar o projeto.

## ✨ Sobre o projeto

A Lemida é uma plataforma educacional na qual o aluno cria uma conta, acessa seu curso e percorre uma trilha de aprendizagem organizada em fases e etapas.

Cada lição pode combinar conteúdos de leitura, imagens, campos de escrita e perguntas de verificação. A proposta é estruturar a experiência de aprendizagem em unidades menores, com navegação entre atividades e registro de conclusão.

O repositório reúne duas aplicações:

| Aplicação | Responsabilidade | Documentação |
|---|---|---|
| [`lemida-app`](apps/lemida-app) | Interface utilizada pelos alunos | [README do frontend](apps/lemida-app/README.md) |
| [`lemida-id`](apps/lemida-id) | API de contas, cursos, progresso e arquivos | [README da API](apps/lemida-id/README.md) |

## 🎬 Demonstração
<p align="center">
  <img width="800" alt="Login — Lemida" src="https://github.com/user-attachments/assets/a784a699-76a2-4750-9e66-48628942bb81" />
</p>

<p align="center">
  <strong>01 · Autenticação</strong><br />
  <sub>Entrada na plataforma e acesso à experiência de aprendizagem.</sub>
</p>

<br />

<p align="center">   <img width="800" alt="Navegação da Home até Aprendizado — Lemida" src="https://github.com/user-attachments/assets/013a59fa-e60e-48e0-8f51-ce1d87b70a33" /> </p>

<p align="center">   <strong>02 · Navegação pela plataforma</strong><br />   <sub>Da página inicial até a trilha de aprendizagem.</sub> </p>

<br />

<p align="center">
  <img width="800" alt="Navegação dentro da lição — Lemida" src="https://github.com/user-attachments/assets/2e093473-4525-44b8-9f0a-6dd33a9d90b3" />
</p>

<p align="center">
  <strong>03 · Experiência de aprendizagem</strong><br />
  <sub>Navegação entre conteúdos e etapas de uma lição.</sub>
</p>

<br />

<p align="center">
  <img width="800" alt="Cadastro de usuário — Lemida" src="https://github.com/user-attachments/assets/712d04d0-74c0-4dcb-ac87-4987cf7ace0c" />
</p>

<p align="center">
  <strong>04 · Criação de conta</strong><br />
  <sub>Fluxo de cadastro de novos usuários na plataforma.</sub>
</p>

## 🧭 Jornada do aluno

```mermaid
flowchart LR
    A(["Cadastro ou login"]) --> B["Página inicial"]
    B --> C["Trilha de aprendizagem"]
    C --> D["Lição interativa"]
    D --> E["Registro de conclusão"]
    E --> C

    style A fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style B fill:#eff6ff,stroke:#3b82f6,color:#1e40af
    style C fill:#dcfce7,stroke:#16a34a,color:#14532d
    style D fill:#fef3c7,stroke:#d97706,color:#78350f
    style E fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

A jornada representa o fluxo previsto pela plataforma. A exibição do progresso ao aluno ainda apresenta limitações, descritas em [Estado atual](#estado-atual).

## 🏗️ Arquitetura

A aplicação utiliza uma arquitetura separada entre interface e backend. O navegador acessa o frontend, que consome a API por HTTP. A API centraliza as operações de persistência e as integrações externas.

<p align="center">
  <img src="apps/lemida-id/docs/assets/lemida-architecture.gif" width="100%" alt="Diagrama animado da arquitetura da Lemida: frontend, API, PostgreSQL, Supabase Storage e Brevo" />
</p>

### Stack tecnológica

| Camada | Tecnologias | Responsabilidade |
|---|---|---|
| Frontend | <img src="https://cdn.simpleicons.org/nextdotjs/000000" width="16" alt="Next.js" /> Next.js 16, React 19 e TypeScript | Interface e navegação |
| Interface visual | Material UI, Axios e TanStack React Query | Componentes, comunicação HTTP e operações de dados |
| Backend | Node.js, Express 5 e TypeScript | Endpoints e regras da API |
| ORM | Prisma 4 | Acesso e modelagem dos dados |
| Banco de dados | PostgreSQL | Persistência relacional |
| Armazenamento | Supabase Storage | Arquivos e imagens |
| E-mail | Brevo | Envio de e-mails de recuperação |
| Monorepo | pnpm workspaces | Organização das aplicações e dependências |

### Organização do repositório

```text
.
├── apps/
│   ├── lemida-app/
│   │   ├── docs/
│   │   ├── public/
│   │   └── src/
│   └── lemida-id/
│       ├── docs/
│       ├── prisma/
│       └── src/
├── docs/
│   └── assets/
├── package.json
└── pnpm-workspace.yaml
```

- `apps/lemida-app`: frontend, recursos estáticos e documentação específica da interface.
- `apps/lemida-id`: backend, schema do Prisma, migrations e documentação da API.
- `docs/assets`: demonstrações visuais utilizadas nesta documentação.
- `package.json`: scripts definidos na raiz do monorepo.
- `pnpm-workspace.yaml`: configuração dos workspaces.

## 🚀 Como executar

### Requisitos

- Node.js 22 ou superior.
- pnpm 8.15.9.
- PostgreSQL acessível.
- Projeto Supabase com bucket configurado.
- Conta Brevo e chave de API para envio de e-mails.

### 1. Instale as dependências

Na raiz do repositório:

```bash
pnpm install
```

### 2. Configure o frontend

Crie `apps/lemida-app/.env`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:3002
```

### 3. Configure a API

Crie `apps/lemida-id/.env`:

```dotenv
PORT=3002
DATABASE_URL="postgresql://USUARIO:SENHA@HOST:5432/BANCO"
JWT_SECRET="SEU_SEGREDO_JWT"
SUPABASE_URL="https://SEU_PROJETO.supabase.co"
SUPABASE_SECRET_KEY="SUA_CHAVE_SECRETA"
SUPABASE_BUCKET_NAME="NOME_DO_BUCKET"
BREVO_API_KEY="SUA_CHAVE_BREVO"
```

Substitua os valores de exemplo pelas credenciais do seu ambiente. Não compartilhe esses arquivos nem exponha segredos em variáveis `NEXT_PUBLIC_*`.

### 4. Prepare o banco de dados

Confirme primeiro se `DATABASE_URL` aponta para o banco correto. Em seguida, execute na raiz:

```bash
pnpm --filter lemida-id exec prisma generate
pnpm --filter lemida-id exec prisma migrate deploy
```

O segundo comando aplica as migrations pendentes ao banco configurado. Não o execute sem confirmar o destino da conexão.

O repositório não fornece seed de dados. Para navegar pelo conteúdo educacional, também será necessário preparar os registros mínimos descritos no [guia de configuração do frontend](apps/lemida-app/docs/configuration.md#dados-mínimos-para-navegar-pela-plataforma).

### 5. Inicie as aplicações

```bash
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000). Sem uma sessão, o usuário deverá ser direcionado para a tela de login.

Para detalhes sobre execução individual, configuração do banco e resolução de problemas, consulte [Configuração e execução](apps/lemida-app/docs/configuration.md).

## 📍 Estado atual

A Lemida está em desenvolvimento. A tabela abaixo distingue os fluxos existentes das limitações conhecidas.

| Área | Situação atual |
|---|---|
| Cadastro e login | Implementados, mas o cadastro com e-mail duplicado pode derrubar a API |
| Trilha e lições | Navegação implementada, com falhas em algumas imagens; vídeos não são exibidos e textos escritos não são salvos |
| Conclusão de etapas | O registro é realizado, mas ainda não é apresentado ao aluno como progresso real |
| Progresso e conquistas na página inicial | Valores fixos e ilustrativos |
| Avatar | O envio funciona, mas a substituição ainda não está disponível |
| Recuperação de senha | Incompleta: valida o código, mas não permite definir uma nova senha |
| Documentos, notas e perfil | Itens presentes no menu, mas páginas inexistentes |
| Área administrativa | Não implementada |
| Testes automatizados | Não implementados |

### ⚠️ Segurança antes da produção

A API ainda não verifica o token de login para proteger suas rotas. Portanto, as rotas não devem ser consideradas protegidas apenas porque o frontend exige uma sessão.

**Não exponha a API na internet nem utilize dados reais de alunos antes de corrigir os problemas de autenticação e autorização.**

Consulte os [problemas conhecidos do backend](apps/lemida-id/docs/known-issues.md) para entender as limitações e as correções pendentes.

## 📚 Documentação técnica

A documentação está dividida por responsabilidade para facilitar a navegação de desenvolvedores e colaboradores.

| Quero entender... | Documento |
|---|---|
| Como configurar e executar o projeto | [Configuração e execução](apps/lemida-app/docs/configuration.md) |
| O comportamento das telas e suas rotas | [Páginas e rotas](apps/lemida-app/docs/routes-and-pages.md) |
| Login, cadastro, sessão e navegação | [Autenticação e navegação](apps/lemida-app/docs/authentication-and-navigation.md) |
| Fases, lições, progresso e avatar | [Aprendizado e perfil](apps/lemida-app/docs/learning-and-profile-flows.md) |
| Hooks e gerenciamento de estado | [Hooks e estado](apps/lemida-app/docs/hooks-and-state.md) |
| Componentes, tema e formulários | [Componentes e formulários](apps/lemida-app/docs/components-and-forms.md) |
| Comunicação entre frontend e API | [Integração com a API](apps/lemida-app/docs/api-integration.md) |
| Organização do frontend | [Arquitetura do frontend](apps/lemida-app/docs/architecture.md) |
| Organização do backend e persistência | [Arquitetura do backend](apps/lemida-id/docs/architecture.md) |
| Configuração da API | [Configuração do backend](apps/lemida-id/docs/configuration.md) |
| Riscos e limitações identificados | [Problemas conhecidos do backend](apps/lemida-id/docs/known-issues.md) |

## 🐙 Encerramento

A Lemida reúne uma interface educacional, uma API própria e integrações de persistência e armazenamento em uma estrutura monorepo.

O foco atual é evoluir a experiência de aprendizagem, consolidar os fluxos de negócio e corrigir as limitações técnicas e de segurança antes de considerar uma implantação em produção.

<p align="center">
  <img src="apps/lemida-app/public/images/povo_posicao_8_sem_fundo.png" width="120" alt="Mascote da Lemida" />
  <br />
  <sub>Lemida — plataforma educacional em desenvolvimento.</sub>
</p>

# Lemida App

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,materialui&theme=dark" alt="Tecnologias utilizadas: Next.js, React, TypeScript e Material UI" />
</p>

<p align="center">
  **Aplicação web de aprendizagem da plataforma Lemida**
  <br />
  Interface dos alunos para autenticação, acompanhamento do curso e realização de lições.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2.10-black?logo=next.js&logoColor=white" alt="Next.js 16.2.10" />
  <img src="https://img.shields.io/badge/React-19.2.4-149eca?logo=react&logoColor=white" alt="React 19.2.4" />
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5.9.3" />
  <img src="https://img.shields.io/badge/Material%20UI-9.2.0-007FFF?logo=mui&logoColor=white" alt="Material UI 9.2.0" />
</p>

---

## Visão geral

O `lemida-app` é a aplicação frontend da plataforma Lemida, utilizada pelos alunos para criar uma conta, realizar login, acompanhar seu curso e executar as atividades de aprendizagem.

Desenvolvida com **Next.js e App Router**, a aplicação organiza as páginas, os componentes compartilhados, a sessão do usuário e a comunicação com uma API HTTP externa.

O endereço da API é configurado por variável de ambiente, permitindo separar a aplicação frontend do serviço responsável pelos dados e pelas operações de negócio.

### Principais responsabilidades

- **Autenticação:** login, cadastro e validação de códigos de recuperação de senha.
- **Experiência de aprendizagem:** navegação pelas fases do curso e acesso às lições.
- **Acompanhamento:** apresentação do curso, do progresso e das conquistas na página inicial.
- **Integração com o backend:** execução de requisições HTTP para obter e manipular dados.
- **Interface:** componentes reutilizáveis, tema visual e organização das páginas.

> **Estado atual:** o frontend possui fluxos implementados e limitações conhecidas. Confira o comportamento no código antes de considerar qualquer funcionalidade como concluída.

## Início rápido

### Pré-requisitos

| Requisito | Versão |
|---|---|
| Node.js | 20.9 ou superior |
| pnpm | 8.15.9 |

### 1. Instale as dependências

Execute os comandos dentro do diretório da aplicação:

```bash
pnpm install
```

### 2. Configure a variável de ambiente

Crie um arquivo `.env` na pasta do `lemida-app`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:<porta-da-api>
```

Substitua `<porta-da-api>` pela porta efetivamente utilizada pela API.

**Atenção à segurança:** variáveis com o prefixo `NEXT_PUBLIC_` podem ser disponibilizadas ao navegador. Não coloque senhas, tokens privados ou outras credenciais nessa variável. Seu valor é incorporado ao build, portanto alterações no ambiente de execução não substituem uma nova compilação quando o valor precisa mudar.

### 3. Inicie o servidor de desenvolvimento

```bash
pnpm dev
```

Acesse a aplicação:

[http://localhost:3000](http://localhost:3000)

Sem uma sessão válida, a navegação redireciona para `/login`. Para autenticar e utilizar os fluxos que dependem do backend, a API precisa estar em execução e acessível pelo endereço configurado.

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `pnpm dev` | Inicia o servidor de desenvolvimento. |
| `pnpm build` | Gera o build de produção. Há erros de tipagem documentados que devem impedir sua conclusão no estado descrito. |
| `pnpm start` | Inicia a aplicação utilizando o build gerado. |
| `pnpm lint` | Executa o ESLint. |

**Testes automatizados:** não há testes automatizados implementados, conforme o estado documentado.

---

## Páginas e rotas

| Rota | Responsabilidade | Acesso |
|---|---|---|
| `/login` | Login, cadastro e código de recuperação de senha. | Sem sessão |
| `/` | Página inicial com avatar, curso, progresso e conquistas. | Com sessão |
| `/aprendizado` | Exibição das fases do curso e de suas etapas. | Com sessão |
| `/licao?step_id=<id>` | Exibição do conteúdo de uma etapa e de sua conclusão. | Com sessão |

As páginas privadas são organizadas pelo grupo de rotas `(private)`, que compartilha o layout e a verificação de sessão.

Consulte [Páginas e rotas](docs/routes-and-pages.md) para conhecer os dados, as ações e os estados de cada página.

## Arquitetura e fluxo de dados

A aplicação separa a apresentação da interface, a lógica reutilizável e a comunicação com a API.

```mermaid
flowchart TD
    U["Aluno no navegador"]
    P["Páginas e layouts<br/>Next.js App Router"]
    H["Hooks<br/>Sessão e busca de dados"]
    S["Services<br/>Requisições HTTP"]
    A["API HTTP externa"]

    U --> P
    P --> H
    H --> S
    S --> A
    A --> S
    S --> H
    H --> P
    P --> U

    classDef frontend fill:#172554,stroke:#60A5FA,color:#FFFFFF
    classDef integration fill:#312E81,stroke:#A5B4FC,color:#FFFFFF
    classDef external fill:#14532D,stroke:#4ADE80,color:#FFFFFF

    class P,H frontend
    class S integration
    class A external
```

<sub>Fluxo lógico da aplicação, baseado na organização documentada. O diagrama não representa protocolos adicionais nem garante que todos os fluxos utilizem exatamente a mesma sequência.</sub>

### Organização dos diretórios

```text
src/
├── app/
│   ├── layout.tsx
│   ├── login/
│   ├── (private)/
│   └── components/
├── contexts/
├── hooks/
├── lib/
├── providers/
├── services/
├── theme/
└── types/
```

| Diretório ou arquivo | Responsabilidade |
|---|---|
| `src/app/` | Rotas e layouts da aplicação. |
| `src/app/layout.tsx` | Layout raiz e configuração dos providers. |
| `src/app/login/` | Página de autenticação. |
| `src/app/(private)/` | Página inicial, aprendizado e lições protegidas pela estrutura de navegação privada. |
| `src/app/components/` | Componentes compartilhados da aplicação. |
| `src/contexts/` | Contexto da sessão do usuário (`AuthContext`). |
| `src/hooks/` | Hooks de sessão e busca de dados. |
| `src/lib/` | Utilitários de sessão armazenada no `localStorage`. |
| `src/providers/` | Providers do React Query e do tema. |
| `src/services/` | Funções responsáveis pelas requisições à API. |
| `src/theme/` | Tema do Material UI. |
| `src/types/` | Tipos compartilhados. |

### Onde implementar uma nova funcionalidade

Como regra geral, o fluxo de dados segue a sequência:

**Página → Hook → Serviço → API**

Para adicionar uma nova página privada, utilize a estrutura:

```text
src/app/(private)/<nome>/page.tsx
```

A página herda o menu e a verificação de sessão definidos pela estrutura privada existente.

Antes de introduzir novas responsabilidades ou duplicar lógica, consulte [Arquitetura — onde implementar](docs/architecture.md#6-onde-implementar).

---

## Stack tecnológica

Os ícones abaixo são carregados externamente pelo Skill Icons. A tabela identifica as versões e as responsabilidades registradas para cada dependência.

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,materialui&theme=dark" alt="Logotipos do Next.js, React, TypeScript e Material UI" />
</p>

| Tecnologia | Versão | Responsabilidade |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.2.10 | Rotas, layouts, fontes e imagens. |
| [React](https://react.dev/) | 19.2.4 | Construção da interface. |
| [TypeScript](https://www.typescriptlang.org/) | 5.9.3 | Tipagem estática, com modo `strict`. |
| [Material UI](https://mui.com/) | 9.2.0 | Componentes, tema e ícones. |
| [Axios](https://axios-http.com/) | 1.18.1 | Requisições HTTP. |
| [TanStack React Query](https://tanstack.com/query/latest) | 5.108.0 | Gerenciamento de consultas nos hooks de arquivos. |

> As versões são reproduzidas a partir do documento original e não foram verificadas contra o `package.json` ou o lockfile nesta atualização.

---

## Documentação complementar

A documentação é organizada por responsabilidade para facilitar a manutenção e reduzir a duplicação de informações.

| Documento | Quando consultar |
|---|---|
| [Arquitetura](docs/architecture.md) | Entender as camadas da aplicação e decidir onde implementar código novo. |
| [Páginas e rotas](docs/routes-and-pages.md) | Consultar os dados, as ações e os estados de cada página. |
| [Autenticação e navegação](docs/authentication-and-navigation.md) | Modificar login, cadastro, sessão ou controle de acesso. |
| [Aprendizado e perfil](docs/learning-and-profile-flows.md) | Trabalhar com fases, lições, progresso ou avatar. |
| [Integração com a API](docs/api-integration.md) | Consultar requisições HTTP e tratamento de erros. |
| [Hooks e estado](docs/state-management.md) | Reutilizar hooks ou modificar a sincronização de dados. |
| [Componentes e formulários](docs/components-and-forms.md) | Reutilizar componentes, tema e validações. |
| [Configuração e execução](docs/configuration.md) | Preparar o ambiente e investigar problemas de execução. |

---

<p align="center">
  <sub>Lemida App · Documentação técnica do frontend</sub>
</p>

# Lemida ID

**Serviço de autenticação, dados educacionais e integração da plataforma Lemida.**

O `lemida-id` é a API REST responsável por atender às operações de autenticação, gerenciamento de usuários, recuperação de acesso, consulta de dados educacionais, registro de progresso e integração com serviços externos da plataforma Lemida.

Desenvolvido em TypeScript com Node.js e Express 5, o serviço faz parte de um monorepo gerenciado pelo pnpm, no qual o frontend e o backend possuem responsabilidades separadas.

> **Status:** Em desenvolvimento. A implementação possui limitações conhecidas de segurança, tratamento de erros e observabilidade que precisam ser consideradas antes de uma utilização em produção.

---

## Índice

- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Stack tecnológica](#stack-tecnológica)
- [Arquitetura](#arquitetura)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Fluxo de uma requisição](#fluxo-de-uma-requisição)
- [Configuração do ambiente](#configuração-do-ambiente)
- [Execução](#5-inicie-o-backend)
- [Banco de dados](#banco-de-dados)
- [Integrações externas](#integrações-externas)
- [Segurança e limitações](#segurança-e-limitações)
- [Diagnóstico e troubleshooting](#diagnóstico-e-troubleshooting)
- [Documentação técnica](#documentação-técnica)
- [Manutenção e contribuição](#manutenção-e-contribuição)

---

## Visão geral

O `lemida-id` centraliza operações de backend utilizadas pela aplicação `lemida-app`, mantendo separadas as responsabilidades de apresentação, processamento das regras de negócio e persistência de dados.

| Responsabilidade | Implementação |
|---|---|
| Comunicação HTTP | Express 5 |
| Regras de negócio | Camada de services |
| Persistência relacional | PostgreSQL com Prisma ORM |
| Autenticação | JWT e bcrypt |
| Recuperação de acesso | Códigos de recuperação e envio de e-mail |
| Arquivos | Supabase Storage |
| E-mails transacionais | Brevo |

O backend expõe endpoints HTTP para o frontend e utiliza serviços externos quando necessário para executar operações como armazenamento de arquivos e envio de mensagens.

## Funcionalidades

### Autenticação e gerenciamento de usuários

- Cadastro de usuários.
- Login e emissão de tokens JWT.
- Alteração de senha.
- Geração e validação de códigos para recuperação de acesso.
- Envio de e-mails relacionados à recuperação de senha.

### Dados educacionais

- Consulta de instituições e vínculos de usuários.
- Consulta de cursos, matrículas, fases, etapas e conteúdos.
- Recuperação de informações necessárias à navegação pela plataforma educacional.

### Progresso e interações

- Criação e consulta do progresso das etapas.
- Registro de interações realizadas pelos usuários.

### Armazenamento de arquivos

- Integração com Supabase Storage.
- Operações de upload e gerenciamento de arquivos disponibilizadas pelas rotas de armazenamento.

As funcionalidades descritas correspondem aos domínios identificados na implementação analisada. Sua disponibilidade não significa que todas as operações contem com autenticação, autorização ou validação completas.

---

## Stack tecnológica

Backend e desenvolvimento

<table>
  <tr>
    <td align="center" width="25%">
      <img src="https://cdn.simpleicons.org/nodedotjs/339933" width="42" height="42" alt="Node.js" /><br />
      <strong>Node.js</strong><br />
      <sub>Runtime</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://cdn.simpleicons.org/typescript/3178C6" width="42" height="42" alt="TypeScript" /><br />
      <strong>TypeScript</strong><br />
      <sub>Linguagem</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://cdn.simpleicons.org/express/000000" width="42" height="42" alt="Express" /><br />
      <strong>Express 5</strong><br />
      <sub>Servidor HTTP</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://cdn.simpleicons.org/pnpm/F69220" width="42" height="42" alt="pnpm" /><br />
      <strong>pnpm</strong><br />
      <sub>Pacotes e scripts</sub>
    </td>
  </tr>
</table>

Banco de dados e persistência

<table>
  <tr>
    <td align="center" width="33%">
      <img src="https://cdn.simpleicons.org/postgresql/4169E1" width="42" height="42" alt="PostgreSQL" /><br />
      <strong>PostgreSQL</strong><br />
      <sub>Banco relacional</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.simpleicons.org/prisma/2D3748" width="42" height="42" alt="Prisma" /><br />
      <strong>Prisma ORM</strong><br />
      <sub>Consultas e persistência</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.simpleicons.org/supabase/3FCF8E" width="42" height="42" alt="Supabase" /><br />
      <strong>Supabase Storage</strong><br />
      <sub>Armazenamento de arquivos</sub>
    </td>
  </tr>
</table>

Autenticação e serviços externos

<table>
  <tr>
    <td align="center" width="33%">
      <img src="https://cdn.simpleicons.org/jsonwebtokens/000000" width="42" height="42" alt="JSON Web Tokens" /><br />
      <strong>jsonwebtoken</strong><br />
      <sub>Assinatura de tokens JWT</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.simpleicons.org/brevo/0B996E" width="42" height="42" alt="Brevo" /><br />
      <strong>Brevo</strong><br />
      <sub>E-mails transacionais</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.simpleicons.org/letsencrypt/003A70" width="42" height="42" alt="Segurança" /><br />
      <strong>bcrypt</strong><br />
      <sub>Hash e verificação de senhas</sub>
    </td>
  </tr>
</table>

Ferramentas e infraestrutura de execução

<table>
  <tr>
    <td align="center" width="25%">
      <strong>ESM</strong><br />
      <sub>Sistema de módulos</sub>
    </td>
    <td align="center" width="25%">
      <strong>Multer</strong><br />
      <sub>Recepção de arquivos</sub>
    </td>
    <td align="center" width="25%">
      <strong>tsx</strong><br />
      <sub>Execução em desenvolvimento</sub>
    </td>
    <td align="center" width="25%">
      <strong>tsc</strong><br />
      <sub>Verificação e compilação</sub>
    </td>
  </tr>
</table>

As versões e os requisitos efetivos devem ser conferidos nos arquivos `package.json` e no lockfile do repositório.

---

## Arquitetura

O backend utiliza uma organização em camadas, separando o roteamento HTTP, o tratamento das requisições, as regras de negócio e o acesso aos dados.

```mermaid
flowchart TD
    A["lemida-app<br/>Frontend"] -->|"HTTP / API REST"| B["lemida-id<br/>Express 5"]

    B --> C["Routes"]
    C --> D["Controllers"]
    D --> E["Services"]
    E --> F["Repositories"]

    F --> G[("PostgreSQL")]
    F --> H["Supabase Storage"]
    E --> I["Brevo"]

    G --- J["Prisma ORM"]
```

### Responsabilidades das camadas

| Camada | Responsabilidade |
|---|---|
| Routes | Associar métodos e caminhos HTTP aos controllers |
| Controllers | Interpretar requisições, definir respostas HTTP e tratar erros |
| Services | Executar regras de negócio e coordenar operações |
| Repositories | Centralizar o acesso ao banco e aos serviços de persistência |
| Middlewares | Implementar funcionalidades intermediárias, incluindo upload |
| DTOs | Definir os tipos utilizados na comunicação interna |
| Lib | Disponibilizar instâncias compartilhadas de clientes e integrações |

O fluxo de dependências segue, predominantemente, a direção `routes → controllers → services → repositories → lib`. As dependências são instanciadas diretamente, sem um contêiner de injeção de dependências.

**Importante:** os DTOs existentes são definições de tipos TypeScript e não garantem, por si só, validação dos dados em tempo de execução.

### Aplicações relacionadas

O `lemida-id` integra o monorepo da plataforma:

| Aplicação | Responsabilidade |
|---|---|
| `apps/lemida-app` | Interface web consumidora da API |
| `apps/lemida-id` | Backend, autenticação, regras de negócio e integrações |

A comunicação entre as aplicações ocorre por HTTP. O frontend utiliza Axios e TanStack React Query para realizar e gerenciar requisições, conforme a configuração documentada da aplicação.

---

## Estrutura do projeto

```text
apps/
└── lemida-id/
    ├── src/
    │   ├── controllers/
    │   ├── dtos/
    │   ├── lib/
    │   ├── middlewares/
    │   ├── repositories/
    │   ├── routes/
    │   ├── services/
    │   ├── app.ts
    │   └── server.ts
    ├── prisma/
    │   ├── migrations/
    │   └── schema.prisma
    ├── .env
    ├── package.json
    ├── architecture.md
    └── known-issues.md
```

*Estrutura representativa dos diretórios relevantes; a presença de cada arquivo deve ser conferida no repositório.*

| Caminho | Finalidade |
|---|---|
| `src/server.ts` | Carrega as variáveis de ambiente e inicia o servidor |
| `src/app.ts` | Configura o Express, o CORS, o parser JSON e os routers |
| `src/routes/` | Define os endpoints da API |
| `src/controllers/` | Processa requisições e monta respostas HTTP |
| `src/services/` | Implementa as regras de negócio |
| `src/repositories/` | Executa operações de acesso aos dados e integrações de persistência |
| `src/middlewares/` | Contém middlewares, incluindo a configuração de upload do Multer |
| `src/dtos/` | Reúne definições de tipos utilizadas pela aplicação |
| `src/lib/` | Centraliza instâncias compartilhadas, como Prisma e Supabase |
| `prisma/schema.prisma` | Define os modelos, campos, relações e configurações do Prisma |
| `prisma/migrations/` | Armazena o histórico de alterações estruturais do banco |
| `architecture.md` | Documenta arquitetura, banco, integridade, integrações e segurança |
| `known-issues.md` | Registra problemas conhecidos, impactos e prioridades |

---

## Fluxo de uma requisição

O fluxo geral de processamento segue a sequência abaixo:

```mermaid
sequenceDiagram
    participant F as Frontend
    participant R as Routes
    participant C as Controller
    participant S as Service
    participant P as Repository
    participant DB as PostgreSQL

    F->>R: Requisição HTTP
    R->>C: Encaminhamento da rota
    C->>S: Chamada da operação
    S->>P: Consulta ou alteração de dados
    P->>DB: Operação via Prisma
    DB-->>P: Resultado
    P-->>S: Dados retornados
    S-->>C: Resultado da regra de negócio
    C-->>F: Resposta HTTP
```

Esse diagrama representa o fluxo arquitetural esperado para operações que consultam ou alteram dados relacionais. O tratamento de erros, as validações e as integrações externas variam conforme a rota.

A implementação atual apresenta diferenças importantes em relação a um fluxo com tratamento global de erros: os controllers possuem tratamento de exceções próprio, e algumas rotas não utilizam `try/catch`. Consulte [`architecture.md`](./docs/architecture.md) e [`known-issues.md`](./docs/known-issues.md) para os detalhes identificados.

---

## Configuração do ambiente

### Requisitos

- **Node.js:** 22 ou superior, considerando o requisito declarado pela versão instalada de `@supabase/supabase-js`.
- **pnpm:** versão 8.15.9, conforme a configuração do monorepo.
- **PostgreSQL:** instância acessível pela aplicação.
- **Supabase:** projeto configurado e bucket de armazenamento criado.
- **Brevo:** conta e chave de API configuradas para o envio de e-mails de recuperação.

O projeto não declara atualmente `engines` nem possui `.nvmrc`, conforme a análise técnica registrada. Verifique também a versão efetiva do Node.js utilizada no ambiente.

### 1. Instale as dependências

Na raiz do monorepo:

```bash
pnpm install
```

### 2. Configure as variáveis de ambiente

Crie o arquivo `apps/lemida-id/.env`:

```dotenv
PORT=3002
DATABASE_URL="postgresql://USUARIO:SENHA@HOST:5432/BANCO"
JWT_SECRET="SEU_SEGREDO_JWT"
SUPABASE_URL="https://SEU_PROJETO.supabase.co"
SUPABASE_SECRET_KEY="SUA_CHAVE_SECRETA"
SUPABASE_BUCKET_NAME="NOME_DO_BUCKET"
BREVO_API_KEY="SUA_CHAVE_BREVO"
```

Substitua os valores pelos dados do ambiente que será utilizado.

| Variável | Finalidade | Obrigatoriedade |
|---|---|---|
| `PORT` | Porta HTTP do backend | Necessária para garantir a porta esperada |
| `DATABASE_URL` | Conexão com o PostgreSQL | Obrigatória para operações com o banco |
| `JWT_SECRET` | Assinatura de tokens JWT | Obrigatória para o login |
| `SUPABASE_URL` | Endereço do projeto Supabase | Obrigatória para inicializar a integração |
| `SUPABASE_SECRET_KEY` | Credencial privilegiada do servidor | Obrigatória para inicializar a integração |
| `SUPABASE_BUCKET_NAME` | Bucket utilizado pelas rotas de armazenamento | Necessária para operações de storage |
| `BREVO_API_KEY` | Autenticação na API de e-mail | Necessária para o envio de e-mails |

**Segurança:** não versione o arquivo `.env`. A `SUPABASE_SECRET_KEY` é exclusiva do backend e nunca deve ser disponibilizada ao frontend.

A variável `NEXT_PUBLIC_API_URL` pode estar presente no arquivo de ambiente utilizado localmente, mas não é consumida pelo backend analisado.

### 3. Gere o Prisma Client

A partir de `apps/lemida-id`:

```bash
pnpm exec prisma generate
```

Esse comando gera o cliente necessário para as operações de banco de dados com base no schema do Prisma.

### 4. Aplique as migrations

Ainda em `apps/lemida-id`:

```bash
pnpm exec prisma migrate deploy
```

> **Atenção:** esse comando altera o banco apontado por `DATABASE_URL` ao aplicar migrations pendentes. Confirme a conexão, o ambiente e o histórico de migrations antes de executá-lo em uma base com dados existentes.

A aplicação das migrations não substitui a configuração inicial dos dados educacionais, que atualmente depende de inserções prévias no banco.

### 5. Inicie o backend

No diretório `apps/lemida-id`:

```bash
pnpm dev
```

O script de desenvolvimento utiliza `tsx watch src/server.ts`.

A porta esperada é `3002`, desde que `PORT` esteja configurada corretamente e não exista conflito com outro processo.

### Outros comandos

```bash
# Compilar o backend
pnpm build

# Executar a versão compilada
pnpm start
```

O build utiliza `tsc`, com saída em `dist/`, e a execução de produção utiliza `node dist/server.js`.

**Limitação conhecida:** a compilação apresenta erros de tipagem no estado documentado do projeto. A existência desses scripts não significa que o build tenha sido validado com sucesso.

Os comandos acima devem ser executados no diretório do backend. Os comandos equivalentes na raiz dependem do nome efetivamente declarado no `package.json` do pacote.

---

## Banco de dados

O schema está localizado em [`prisma/schema.prisma`](./prisma/schema.prisma).

A persistência utiliza PostgreSQL com Prisma ORM, contemplando entidades relacionadas a usuários, instituições, cursos, matrículas, etapas educacionais, conteúdos, progresso e interações.

| Modelo | Finalidade |
|---|---|
| `User` | Contas de usuários |
| `UserAccessesCode` | Códigos de recuperação de acesso |
| `Institution` | Instituições de ensino |
| `UserRole` | Vínculos entre usuários e instituições |
| `Course` | Cursos |
| `UserCourse` | Matrículas em cursos |
| `CourseItems` | Fases dos cursos |
| `Steps` | Etapas das fases |
| `StepContent` | Blocos de conteúdo das etapas |
| `StepProgress` | Progresso dos usuários nas etapas |
| `Interaction` | Registro de interações |

### Dados iniciais

Na implementação analisada, não existem rotas nem seeds responsáveis pelo cadastro inicial de instituições, vínculos, cursos, matrículas, fases, etapas e conteúdos.

Esses dados precisam ser inseridos previamente no banco para que os fluxos educacionais que dependem deles funcionem corretamente.

### Migrations e integridade

O histórico analisado contém 12 migrations, de `20260727224759_init` a `20261214100432_add_step_progress_and_interactions`.

Algumas alterações exigem atenção especial:

- Uma migration adiciona `expires_at` como obrigatório sem valor padrão, o que pode impedir sua aplicação em uma base que já contenha códigos de recuperação.
- Uma migration renomeia tabelas e cria `step_content`.
- Outra remove a coluna `correct_response`, ocasionando perda dos dados armazenados nessa coluna.

Também foram identificados pontos de atenção relacionados a chaves estrangeiras, exclusões e consistência entre relacionamentos.

Para compreender o impacto dessas situações, consulte [`architecture.md`](./docs/architecture.md).

---

## Integrações externas

### Supabase Storage

Utilizado para armazenar arquivos por meio de operações disponibilizadas pelas rotas de `/storage`.

O upload utiliza Multer em memória, com limite de 5 MB. A configuração atual não restringe adequadamente o tipo de arquivo nem o caminho informado. O comportamento de sobrescrita também apresenta limitações.

### Brevo

Utilizado para o envio de e-mails transacionais relacionados à recuperação de acesso.

O envio ocorre durante a própria requisição. Uma falha no envio pode resultar em resposta de erro mesmo após o código de recuperação ter sido gravado no banco.

### PostgreSQL

Armazena os dados relacionais consultados e modificados pela aplicação. O acesso é realizado por meio do Prisma Client.

As integrações são executadas de forma síncrona em relação ao fluxo da requisição. Não foram identificados mecanismos implementados de filas, jobs agendados, webhooks ou retentativas automáticas.

---

## Segurança e limitações

A implementação deve ser avaliada considerando os seguintes pontos:

- **Autenticação:** os tokens JWT são emitidos, mas não existe verificação de token implementada nas rotas analisadas.
- **Autorização:** não existe controle de acesso efetivo por perfil nas rotas analisadas.
- **Validação:** os DTOs são tipos estáticos, e a validação em execução é pontual.
- **Códigos de recuperação:** são armazenados em texto puro e não existe rotina automática para remover códigos expirados ou utilizados.
- **CORS:** está configurado sem restrição explícita de origens.
- **Uploads:** há limite de tamanho, mas faltam restrições adequadas de tipo e caminho.
- **Tratamento de erros:** não existe um handler global centralizado; algumas operações não possuem tratamento local de exceções.
- **Observabilidade:** não foram identificados logs estruturados, métricas, tracing distribuído ou endpoint de health check.
- **Transações:** operações que envolvem múltiplas etapas não utilizam transações de banco de dados.

O frontend armazena o token no `localStorage`, mas não o envia nas requisições analisadas. Portanto, a emissão do JWT não representa, isoladamente, proteção das rotas.

Esses pontos são limitações da implementação atual, e não funcionalidades de segurança já disponíveis.

Para obter o detalhamento dos riscos, impactos e prioridades, consulte [`known-issues.md`](./docs/known-issues.md).

---

## Diagnóstico e troubleshooting

| Sintoma | Possível causa | Onde investigar |
|---|---|---|
| Erro informando ausência de `SUPABASE_URL` ou `SUPABASE_SECRET_KEY` | Variáveis ausentes ou vazias | `apps/lemida-id/.env` e `src/lib/supabase.ts` |
| Servidor informa inicialização, mas encerra em seguida | Conflito de porta ou rejeição não tratada | `src/server.ts`, controllers e configuração da porta |
| Erro de conexão com o banco | PostgreSQL indisponível ou `DATABASE_URL` incorreta | `.env` e configuração do Prisma |
| Cadastro concluído, mas sem perfil ou vínculo esperado | Dados iniciais de instituição ou vínculo ausentes | Banco de dados e regras de negócio |
| Erro HTTP 400 durante operações com o banco | Falha convertida em erro pelo controller; a causa real pode ser diferente | Controller, service e repository correspondentes |
| Erro 500 ao reenviar um avatar | O caminho de armazenamento já existe e o upload não o sobrescreve | Rotas e repository de storage |
| Build falha por tipagem | Incompatibilidades de tipos no código atual | Saída do `pnpm build` |

Os sintomas acima são pontos de partida para investigação, não garantias de uma causa única.

Antes de alterar uma regra de negócio, rastreie a chamada desde a rota até o controller, service e repository. Verifique também a resposta HTTP e os logs disponíveis.

---

## Documentação técnica

A documentação é dividida por finalidade para evitar que o README se torne uma reprodução integral dos detalhes internos.

| Documento | Conteúdo |
|---|---|
| [`architecture.md`](./docs/architecture.md) | Arquitetura, camadas, relacionamentos do banco, migrations, integridade, integrações, segurança e processos internos |

Esses documentos complementam este README e devem ser atualizados quando mudanças relevantes forem introduzidas na implementação.

---

## Manutenção e contribuição

Ao modificar o backend, considere os impactos nas camadas envolvidas e no contrato consumido pelo frontend.

| Tipo de alteração | Pontos a revisar |
|---|---|
| Novo endpoint | Route, controller, service, repository e documentação da API |
| Alteração no schema | `prisma/schema.prisma`, migrations e código que consome os modelos |
| Mudança em autenticação | Emissão de JWT, fluxo de login, frontend e controles de acesso |
| Alteração de armazenamento | Upload, permissões do bucket, variáveis de ambiente e tratamento de erros |
| Mudança no contrato HTTP | Controllers, DTOs e consumidores no `lemida-app` |
| Alteração em recuperação de senha | Código de recuperação, persistência, envio de e-mail e tratamento de falhas |

Antes de abrir um pull request, revise o diff, confirme que nenhuma credencial foi adicionada ao repositório e execute as verificações disponíveis no projeto. Como não há testes automatizados identificados na análise, os fluxos afetados precisam ser verificados manualmente até que uma estratégia de testes seja implementada.

---

*Agradeço por ler. Atenciosamente, Isaque Pereira*

# Arquitetura, dados e segurança — Lemida ID


<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=nodejs,ts,express,postgres,prisma,supabase&theme=dark" alt="Node.js, TypeScript, Express, PostgreSQL, Prisma e Supabase" />
  </a>
</p>

<p align="center">
  <strong>Node.js · TypeScript · Express 5 · PostgreSQL · Prisma · Supabase Storage · Brevo</strong>
</p>


## 1. 🌐 Visão geral

O `lemida-id` é uma API REST desenvolvida em TypeScript com módulos ESM e Express 5. Faz parte do monorepo pnpm da plataforma educacional Lemida e é consumido pelo frontend `lemida-app`.

A aplicação utiliza PostgreSQL por meio do Prisma ORM, Supabase Storage para arquivos e Brevo para e-mails transacionais.


<p align="center">
  <img src="./assets/lemida-architecture.gif" alt="Diagrama animado do fluxo entre lemida-app, lemida-id, PostgreSQL, Supabase Storage e Brevo" width="100%" />
</p>

```text
lemida-app
    |
    | HTTP
    v
lemida-id
    |
    +--> PostgreSQL (Prisma)
    +--> Supabase Storage
    +--> Brevo (e-mail transacional)
```

---

## 2. 🧩 Organização em camadas

| Arquivo ou pasta | Responsabilidade |
|---|---|
| `src/server.ts` | Carrega o `.env` e inicializa o servidor |
| `src/app.ts` | Registra CORS, parser JSON e os oito routers |
| `src/routes/` | Associa métodos e caminhos HTTP aos controllers |
| `src/middlewares/` | Contém o middleware de upload com Multer |
| `src/controllers/` | Lê requisições, define status HTTP e converte exceções em respostas |
| `src/services/` | Implementa regras de negócio |
| `src/repositories/` | Acessa o Prisma ou o Supabase |
| `src/dtos/` | Define tipos TypeScript, sem validação automática em runtime |
| `src/lib/` | Mantém instâncias compartilhadas do Prisma e do Supabase |

### 2.1. Fluxo de dependências

O fluxo predominante é:

```text
Route
  |
  v
Controller
  |
  v
Service
  |
  v
Repository
  |
  v
Lib / cliente externo
```


<p align="center">
  <img src="./assets/lemida-layer-flow.gif" alt="Diagrama animado do fluxo Route, Controller, Service, Repository e cliente externo" width="88%" />
</p>

As dependências são instanciadas diretamente com `new`, sem um mecanismo de injeção de dependências.

### 2.2. Dependências compartilhadas

| Componente | Utilização identificada |
|---|---|
| `UserRepository` | Autenticação, códigos de recuperação e consulta de perfil |
| `CourseRepository` | Consulta de perfil e dados de cursos |
| `StepsRepository` | Consulta de dados de cursos e conteúdos das etapas |
| `StepProgressRepository.existStepProgress` | Criação e consulta de progresso |
| `StorageRepository` | Rotas de `/storage` |
| `lib/supabase.ts` | Inicialização do cliente Supabase; depende das variáveis de ambiente correspondentes |

A configuração do Supabase é realizada durante a inicialização. A ausência das variáveis obrigatórias impede que o servidor inicie.

### 2.3. Convenções e desvios arquiteturais

- Os caminhos de algumas rotas utilizam verbos, como `findRole` e `createInteraction`.
- Parte dos nomes de routers inclui o sufixo `Router`.
- O tratamento de erros é repetido em vários controllers.
- Não existe um handler global de erros.
- Há controllers que recebem callbacks sem devolver a Promise da operação assíncrona ao Express, comprometendo o tratamento de rejeições.
- As rotas de `/storage` utilizam `.bind()` na associação dos handlers, diferentemente do padrão encontrado em outros controllers.

### 2.4. Código existente sem utilização por rotas

Foram identificados elementos que não são utilizados pelas rotas analisadas:

- `institution.service.ts`, que exporta uma segunda classe chamada `UserRoleService`.
- `UserRoleService.createRole`.
- `UserRoleRepository.createRole`.
- `UserCourseRepository.createUserCourse`.
- Tipo `CreateUserAccessesCode`.

Esses elementos devem ser avaliados antes de serem removidos ou reutilizados.

---

## 3. 🗄️ Banco de dados

O schema está definido em [`../prisma/schema.prisma`](../prisma/schema.prisma).

### 3.1. Relacionamentos principais

```text
Institution
    |
    +--> UserRole --> User --> UserAccessesCode
    |
    +--> Course
            |
            +--> UserCourse --> User
            |
            +--> CourseItems
                    |
                    +--> Steps
                            |
                            +--> StepContent
                            +--> StepProgress
                            +--> Interaction
```

O diagrama representa as relações conceituais dos modelos. Nem todas as associações são garantidas por chaves estrangeiras no banco.

### 3.2. Modelos e utilização pela API

| Modelo | Tabela | Utilização identificada |
|---|---|---|
| `User` | `user` | Criação, leitura e alteração de senha |
| `UserAccessesCode` | `user_accesses_code` | Criação, leitura e marcação de códigos como usados |
| `Institution` | `institutions` | Consulta |
| `UserRole` | `user_roles` | Consulta |
| `Course` | `course` | Consulta |
| `UserCourse` | `user_course` | Consulta |
| `CourseItems` | `course_items` | Consulta |
| `Steps` | `steps` | Consulta |
| `StepContent` | `step_content` | Consulta |
| `StepProgress` | `step_progress` | Criação e consulta |
| `Interaction` | `interactions` | Criação |

Não existem rotas ou seeds identificados para cadastrar instituições, vínculos, cursos, matrículas, fases, etapas ou conteúdos. Esses dados precisam ser inseridos por outro processo.

### 3.3. Restrições de unicidade

Foram identificadas restrições de unicidade para:

- E-mail do usuário.
- CNPJ.
- Par usuário–instituição.
- Par usuário–curso.
- Par etapa–usuário no progresso.

### 3.4. Integridade referencial

Há campos que representam referências a outras entidades sem utilizar chaves estrangeiras:

- `StepProgress.user_id`.
- `Interaction.user_id`.
- `Steps.course_id`.

Isso permite que determinados valores inexistentes sejam gravados e que registros permaneçam órfãos após exclusões.

Existe também redundância na associação de etapas a cursos: uma etapa pode chegar ao curso por `course_item_id → course_id` e por `Steps.course_id`, que é opcional. Não há garantia de que os dois caminhos correspondam ao mesmo curso.

### 3.5. Comportamento de exclusão

| Entidade excluída | Comportamento identificado |
|---|---|
| `User` | Remove vínculos e matrículas; a exclusão é bloqueada se houver códigos de recuperação. Progresso e interações podem ficar órfãos |
| `Institution` | Remove vínculos e cursos, mas a operação é bloqueada se algum curso possuir fases ou matrículas |
| `Course` | Exclusão bloqueada se houver fases ou matrículas |
| `CourseItems` | Remove etapas e, com elas, conteúdo, progresso e interações |
| `Steps` | Remove conteúdo, progresso e interações |

A API analisada não possui rotas de exclusão de registros do banco.

### 3.6. Transações

Não foram identificadas transações explícitas nas operações analisadas.

Operações com múltiplas etapas incluem:

- Criação de um código de recuperação seguida do envio de e-mail.
- Leitura de um código de recuperação seguida da marcação como usado.
- Verificação da existência de progresso seguida de sua criação.

Essas sequências podem deixar o sistema em um estado parcial quando uma etapa falha.

---

## 4. 🔄 Migrations

Foram identificadas 12 migrations, de `20260727224759_init` a `20261214100432_add_step_progress_and_interactions`.

### Migrations que merecem atenção

- `20260930003929`: adiciona `expires_at` como obrigatório, sem valor padrão. Pode falhar quando aplicada a uma tabela que já contenha códigos.
- `20261212163238`: renomeia seis tabelas, preservando os dados, e cria `step_content`.
- `20261213144815`: remove a coluna `correct_response`, eliminando os dados armazenados nessa coluna.

A leitura realizada indica que o resultado das migrations corresponde ao schema atual. As migrations não foram executadas durante a análise e não foi verificado quais estão aplicadas em cada ambiente.

**Antes de aplicar migrations em bancos existentes, verifique o histórico de aplicação, o conteúdo das migrations e a necessidade de backup.**

---

## 5. 🛡️ Segurança

### 5.1. Implementação identificada

| Aspecto | Estado observado |
|---|---|
| Senhas | Hash bcrypt com custo 10; senhas não são devolvidas nas respostas |
| JWT | Assinatura HS256 com `id` e `email`, validade de um dia |
| Verificação do JWT | Não identificada na implementação analisada |
| Autorização | Não identificada; operações utilizam IDs enviados pelo cliente |
| Código de recuperação | Seis caracteres hexadecimais, uso único, validade de 15 minutos e armazenamento em texto puro |
| CORS | `cors()` sem restrições explícitas de origem |
| Consultas SQL | Prisma Client, sem SQL bruto nas consultas analisadas |
| Validação de entrada | Pontual, sem biblioteca de schemas |
| Upload | Limite de 5 MiB, sem restrição identificada de tipo ou caminho |
| Rate limiting | Não identificado |
| Helmet | Não identificado |
| Logs de auditoria | Não identificados |

### 5.2. Integração com o frontend

O `lemida-app` armazena o token JWT no `localStorage`, mas, conforme a análise fornecida, não o envia nas requisições.

Portanto, o fluxo de autenticação precisa ser analisado nos dois projetos. A existência de um token no armazenamento do navegador não significa que as requisições estejam autenticadas.

### 5.3. Considerações

- Tipos TypeScript e DTOs não substituem validações de entrada em runtime.
- A identificação de usuários por IDs fornecidos pelo cliente não substitui a verificação de identidade e autorização no servidor.
- Códigos de recuperação armazenados em texto puro exigem revisão.
- Limitar o tamanho de um upload não garante que seu conteúdo ou destino seja seguro.
- As restrições de CORS não substituem autenticação e autorização.
- A ausência de SQL bruto nas consultas analisadas reduz uma classe de riscos, mas não garante a segurança completa da API.

Os problemas e prioridades estão detalhados em [`known-issues.md`](./known-issues.md).

---

## 6. 🔌 Integrações externas

### 6.1. Brevo

Utilizado para o envio de e-mails transacionais durante a recuperação de acesso.

- O remetente é definido diretamente em `email.service.ts`.
- O envio ocorre durante a própria requisição.
- Se o envio falhar, o código de recuperação já pode ter sido gravado no banco.
- Não foram identificadas retentativas ou timeouts próprios.

### 6.2. Supabase Storage

Utilizado pelas rotas de `/storage`.

- O cliente é inicializado a partir das variáveis de ambiente.
- O upload utiliza Multer em memória.
- O limite informado é de 5 MiB.
- Não foi identificada restrição de tipo ou caminho no upload.
- As rotas retornam erros `400` ou `500`, dependendo da implementação.

O cliente Supabase está configurado com `ws` como transporte de Realtime, mas não foi identificado uso efetivo de recursos de Realtime.

### 6.3. E-mails e imagens

As imagens utilizadas nas mensagens de e-mail são carregadas por URLs públicas do Cloudinary.

Não foram identificados jobs, filas, webhooks, eventos ou tarefas agendadas. Códigos expirados ou usados não são removidos automaticamente por processos de background.

---

## 7. ⚙️ Configuração e execução

### Variáveis de ambiente

O arquivo de ambiente fica em `apps/lemida-id/.env` e está ignorado pelo Git. Não foi identificado um `.env.example`.

| Variável | Obrigatoriedade e finalidade |
|---|---|
| `PORT` | Necessária para controlar a porta esperada; sem ela, o servidor pode selecionar uma porta aleatória e registrar `undefined` |
| `DATABASE_URL` | Conexão com PostgreSQL; sua ausência provoca falhas nas operações de banco |
| `JWT_SECRET` | Segredo para assinatura de tokens; sua ausência provoca falhas no login |
| `SUPABASE_URL` | URL do projeto; necessária para inicializar o cliente |
| `SUPABASE_SECRET_KEY` | Chave secreta do servidor; necessária para inicializar o cliente |
| `SUPABASE_BUCKET_NAME` | Nome do bucket; necessária para operações de storage |
| `BREVO_API_KEY` | Chave de envio de e-mails; necessária para recuperação de acesso |

`NEXT_PUBLIC_API_URL` também consta no ambiente informado, mas não é utilizada pelo backend.

A chave secreta do Supabase deve permanecer exclusivamente no servidor.

### Requisitos de ferramentas

- Node.js 22 ou superior, conforme a exigência declarada pela versão instalada de `@supabase/supabase-js`.
- pnpm 8.15.9, declarado no `package.json` da raiz.
- PostgreSQL em versão compatível com o projeto.

O projeto não declara `engines` nem possui `.nvmrc`, conforme a análise fornecida. Com Node 18, o servidor inicia, mas o Supabase emite um aviso de versão obsoleta.

### Scripts

| Comando | Finalidade |
|---|---|
| `pnpm dev` no pacote | Executa `tsx watch src/server.ts` |
| `pnpm build` no pacote | Compila com `tsc` para `dist/` |
| `pnpm start` no pacote | Executa `node dist/server.js` |
| `pnpm dev` na raiz | Inicia `lemida-id` e `lemida-app` em paralelo |

O comando de desenvolvimento não verifica todos os tipos como parte de um build completo.

A compilação apresenta erros de tipagem no estado analisado, embora o `tsc` ainda emita arquivos.

Não foram identificados scripts de teste, lint, migrations ou geração do Prisma no pacote. O `turbo.json` define tarefas, mas os scripts da raiz não as utilizam diretamente.

### Prisma

- `prisma` e `@prisma/client` estão fixados em `4.15.0`.
- O projeto deve utilizar a documentação correspondente a essa versão.
- `prisma.config.ts` importa `prisma/config`, que não existe nessa versão. A CLI ignora essa configuração e utiliza o caminho padrão `prisma/schema.prisma`.
- Após alterações no schema, é necessário executar `prisma generate`.

---

## 8. 📚 Referências

- Schema: [`../prisma/schema.prisma`](../prisma/schema.prisma)
- README do backend: [`README.md`](../README.md)

---

*Agradeço por ler. Atenciosamente, Isaque Pereira*

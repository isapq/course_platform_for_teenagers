# Configuração e execução

Este documento descreve como preparar o ambiente local do Lemida, configurar as variáveis de ambiente, iniciar o frontend e a API e verificar se a aplicação está funcionando.

Também documenta as dependências de configuração e os problemas conhecidos que podem impedir a execução ou limitar a navegação pela plataforma.

## 1. Visão geral da arquitetura local

O ambiente de desenvolvimento depende de três componentes principais: frontend, API e banco PostgreSQL. O armazenamento de arquivos e o envio de e-mails dependem de serviços externos.

```mermaid
flowchart TD
    A["Navegador"] -->|"localhost:3000"| B["lemida-app<br/>Next.js"]
    B -->|"NEXT_PUBLIC_API_URL"| C["lemida-id<br/>API Node.js"]
    C --> D[("PostgreSQL")]
    C --> E["Supabase Storage"]
    C --> F["Brevo"]

    G["Arquivos .env"] -.-> B
    G -.-> C

    style B fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C fill:#dcfce7,stroke:#16a34a,color:#14532d
    style D fill:#fef3c7,stroke:#d97706,color:#78350f
    style E fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style F fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

O frontend utiliza a URL configurada em `NEXT_PUBLIC_API_URL` para acessar a API. A API, por sua vez, depende da conexão PostgreSQL e das configurações do Supabase Storage e do Brevo.

## 2. Requisitos

| Requisito | Versão ou configuração | Finalidade |
|---|---|---|
| <Entity value="Node.js" category="software" disambig="JavaScript runtime"/> | 22 ou superior | Executar frontend e API conforme os requisitos identificados |
| <Entity value="pnpm" category="software" disambig="Node.js package manager"/> | `8.15.9` | Instalar dependências e executar scripts do monorepo |
| <Entity value="PostgreSQL" category="software" disambig="Relational database"/> | Não especificada | Persistência de dados da API |
| <Entity value="Supabase" category="software" disambig="Backend as a service and storage platform"/> | Projeto com bucket configurado | Armazenamento de avatares e imagens das lições |
| <Entity value="Brevo" category="brand" disambig="Plataforma de e-mail transacional e marketing"/> | Conta e chave de API | Envio de e-mails de recuperação de senha |

### Verificar as versões instaladas

No terminal, execute:

```bash
node --version
pnpm --version
```

O repositório não possui `.nvmrc` nem o campo `engines` para comunicar automaticamente a versão esperada do Node.js.

Segundo os requisitos identificados:

- **Node.js 18:** não atende ao requisito mínimo do Next.js utilizado.
- **Node.js 20:** atende ao mínimo indicado pelo Next.js 16.2.10, mas fica abaixo do requisito declarado pelo SDK do Supabase usado na API.
- **Node.js 22 ou superior:** versão recomendada para este ambiente.

## 3. Configuração das variáveis de ambiente

Os arquivos `.env` são ignorados pelo Git e o repositório não disponibiliza um `.env.example`. Portanto, as variáveis precisam ser configuradas manualmente.

### 3.1. Frontend — `apps/lemida-app/.env`

Configure a URL da API:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:<porta-do-lemida-id>
```

Substitua `<porta-do-lemida-id>` pela porta configurada em `PORT` no backend.

| Variável | Obrigatória | Finalidade |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Sim | Define o endereço da API consumida pelo frontend |

**Atenção à segurança:** variáveis com o prefixo `NEXT_PUBLIC_` podem ser disponibilizadas no navegador. Nunca coloque chaves privadas, senhas ou outros segredos nelas.

Além disso, o valor é incorporado durante o build do Next.js. Alterar a variável exige gerar um novo build para que a mudança seja refletida na aplicação de produção.

### 3.2. Backend — `apps/lemida-id/.env`

A API exige as seguintes configurações:

| Variável | Finalidade |
|---|---|
| `PORT` | Porta em que a API será executada |
| `DATABASE_URL` | String de conexão com o PostgreSQL |
| `JWT_SECRET` | Segredo utilizado na assinatura do token de login |
| `BREVO_API_KEY` | Chave de acesso para envio de e-mails |
| `SUPABASE_URL` | URL do projeto Supabase |
| `SUPABASE_SECRET_KEY` | Chave privada utilizada pela integração com o Supabase |
| `SUPABASE_BUCKET_NAME` | Nome do bucket utilizado para arquivos |

A variável `PORT` deve corresponder à porta utilizada em `NEXT_PUBLIC_API_URL`. O backend deve usar uma porta diferente da `3000`, reservada ao frontend nos comandos documentados.

Sem as configurações `SUPABASE_URL` e `SUPABASE_SECRET_KEY`, a API não inicia.

A configuração detalhada do backend está no [README do Lemida ID](../../lemida-id/README.md#configuração-do-ambiente).

> **Observação:** o `.env` atual do backend também contém `NEXT_PUBLIC_API_URL`, mas nenhum arquivo de `lemida-id/src` utiliza essa variável. A configuração relevante para o endereço de comunicação fica no frontend.

## 4. Instalação e execução

Execute os comandos a partir da raiz do monorepo.

### 4.1. Instalar as dependências

```bash
pnpm install
```

### 4.2. Iniciar frontend e API

```bash
pnpm dev
```

Esse comando inicia os serviços de desenvolvimento configurados na raiz.

### 4.3. Executar os serviços separadamente

| Comando | Efeito |
|---|---|
| `pnpm --filter lemida-app dev` | Inicia somente o frontend na porta `3000` |
| `pnpm --filter lemida-id dev` | Inicia somente a API |
| `pnpm --filter lemida-app build` | Gera o build de produção do frontend |
| `pnpm --filter lemida-app start` | Executa o build de produção gerado |
| `pnpm --filter lemida-app lint` | Executa o ESLint do frontend |

A raiz define somente o script `dev`. Embora o `turbo.json` declare tarefas como `build`, `lint` e `typecheck`, não existem scripts correspondentes na raiz para executá-las diretamente. Nenhuma das aplicações define um script `typecheck`.

## 5. Preparação do banco de dados

O PostgreSQL precisa estar acessível e com as migrations do `lemida-id` aplicadas.

Consulte a seção [Banco de dados do Lemida ID](../../lemida-id/README.md#banco-de-dados) para os comandos específicos de configuração do banco.

O repositório não possui dados iniciais (seed). Portanto, executar as migrations não garante, por si só, que haverá cursos e conteúdos disponíveis para navegação.

### Dados mínimos para navegar pela plataforma

Uma conta recém-criada não exibe um curso automaticamente. Para disponibilizar conteúdo, o banco precisa conter os seguintes dados relacionados:

<box border radius="lg" padding={3} gap={3}>
  <row align="start" gap={3}>
    <box background="surface-secondary" radius="md" padding={2} align="center" justify="center" size="40px">
      <icon name="building-2" size="lg" />
    </box>
    <box flex="1" gap={1}>
      **1. Estrutura do curso**

      Instituição, curso, fases em `course_items` e etapas em `steps`.
    </box>
  </row>
  <divider color="subtle" />
  <row align="start" gap={3}>
    <box background="surface-secondary" radius="md" padding={2} align="center" justify="center" size="40px">
      <icon name="route" size="lg" />
    </box>
    <box flex="1" gap={1}>
      **2. Etapas configuradas**

      Cada etapa precisa ter `course_id` preenchido e `route` no formato `/licao?step_id=<id>`.
    </box>
  </row>
  <divider color="subtle" />
  <row align="start" gap={3}>
    <box background="surface-secondary" radius="md" padding={2} align="center" justify="center" size="40px">
      <icon name="book-open" size="lg" />
    </box>
    <box flex="1" gap={1}>
      **3. Conteúdo das lições**

      Registros em `step_content`, com `index_tab` a partir de `1`.
    </box>
  </row>
  <divider color="subtle" />
  <row align="start" gap={3}>
    <box background="surface-secondary" radius="md" padding={2} align="center" justify="center" size="40px">
      <icon name="users" size="lg" />
    </box>
    <box flex="1" gap={1}>
      **4. Vínculos do usuário**

      Registros correspondentes em `user_roles` e `user_course`.
    </box>
  </row>
</box>

Não existe uma tela administrativa para criar esses dados. A preparação inicial depende de registros existentes ou de inserção controlada no banco.

## 6. Verificar se a aplicação está funcionando

Depois de iniciar os serviços, execute esta sequência de verificações:

<list marker="number" gap={2}>
  <list-item>**API:** confirme no terminal a mensagem `Servidor rodando na porta ...`.</list-item>
  <list-item>**Frontend:** acesse `http://localhost:3000`. Sem sessão, a aplicação deve redirecionar para `/login`.</list-item>
  <list-item>**Autenticação:** entre com uma conta existente e confirme o redirecionamento para `/`, com o nome do usuário.</list-item>
  <list-item>**Curso:** com os vínculos e os dados mínimos do banco configurados, confirme se a página exibe o nome do curso.</list-item>
</list>

Essas verificações cobrem a inicialização básica e o acesso aos dados necessários para navegar pela plataforma. Não substituem uma suíte de testes automatizados.

## 7. Problemas comuns

| Sintoma | Causa provável | Ação recomendada |
|---|---|---|
| O Next.js não inicia e menciona a versão do Node | Node.js inferior ao mínimo exigido | Verifique `node --version` e utilize Node.js 22 ou superior |
| `"Erro ao realizar login."` | API indisponível ou URL incorreta | Confirme se a API está em execução e se `NEXT_PUBLIC_API_URL` aponta para a porta correta |
| A API encerra após um cadastro | E-mail duplicado | Reinicie a API e utilize uma conta com e-mail não duplicado |
| `"Curso não encontrado"` | Ausência de vínculo em `user_roles` ou `user_course` | Verifique os registros e suas relações no banco |
| `LRUCache: calculateSize returned 0` no terminal | Arquivo vazio no cache de imagens | Verifique o arquivo e o fluxo de carregamento da imagem |
| `pnpm --filter lemida-app build` falha na tipagem | Erros de tipagem existentes | Analise os erros apresentados pelo build |

## 8. Testes e automação

O repositório não possui testes automatizados, framework de testes, scripts de teste nas aplicações ou pipeline de integração contínua (CI).

As verificações disponíveis incluem o ESLint e a checagem de tipos realizada durante o build.

Ao introduzir testes, os fluxos prioritários são:

- Login e cadastro.
- Proteção de páginas privadas.
- Conclusão de uma etapa diante de erro de rede.
- Carregamento de conteúdo inválido nas lições.
- Troca de avatar.

Esses fluxos representam áreas relevantes para a confiabilidade da aplicação, especialmente por envolverem autenticação, persistência e estado da interface.

## Documentação relacionada

- [Arquitetura](architecture.md)
- [Páginas e rotas](routes-and-pages.md)
- [Autenticação e navegação](authentication-and-navigation.md)
- [Aprendizado e perfil](learning-and-profile-flows.md)
- [Integração com a API](api-integration.md)
- [README do Lemida ID](../../lemida-id/README.md)

---

<sub>**Escopo:** documentação baseada nas informações fornecidas sobre os requisitos e a execução do projeto. Os comandos, caminhos e comportamentos descritos devem ser conferidos no repositório antes de serem tratados como verificados de forma independente.</sub>
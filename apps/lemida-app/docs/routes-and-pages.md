# Páginas e rotas

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts&theme=dark" alt="Next.js, React e TypeScript" />
</p>

<p align="center">
  **Mapa de navegação e comportamento das páginas**
  <br />
  Rotas, layouts, autenticação, estados de interface e limitações conhecidas.
</p>

---

## Índice

- [1. Mapa de rotas](#1-mapa-de-rotas)
- [2. Layouts](#2-layouts)
- [3. Login e autenticação](#3-login-e-autenticação)
- [4. Página inicial](#4-página-inicial)
- [5. Aprendizado](#5-aprendizado)
- [6. Lições](#6-lições)
- [7. Fluxo de navegação](#7-fluxo-de-navegação)

## 1. Mapa de rotas

O grupo `(private)` é um *route group* do Next.js: organiza arquivos e permite compartilhar um layout, mas não aparece na URL.

| URL | Arquivo | Acesso |
|---|---|---|
| `/login` | `src/app/login/page.tsx` | Somente sem sessão. Com sessão, redireciona para `/`. |
| `/` | `src/app/(private)/page.tsx` | Requer sessão. |
| `/aprendizado` | `src/app/(private)/aprendizado/page.tsx` | Requer sessão. |
| `/licao?step_id=<id>` | `src/app/(private)/licao/page.tsx` | Requer sessão. |

### Rotas e telas não implementadas

Não há rotas dinâmicas, como `[id]`, nem rotas de API no frontend.

Também não existem arquivos `error.tsx`, `loading.tsx` ou `not-found.tsx`. Erros de renderização e URLs inexistentes utilizam as telas padrão do Next.js.

O menu lateral aponta ainda para `/documentos`, `/notas` e `/perfil`. Essas páginas não existem e resultam em erro 404.

### Mapa visual das rotas

```mermaid
flowchart TD
    START(["Acesso à aplicação"])
    LOGIN["/login"]
    HOME["/"]
    LEARN["/aprendizado"]
    LESSON["/licao?step_id=<id>"]
    MISSING["/documentos<br/>/notas<br/>/perfil"]
    NOTFOUND["404"]

    START --> LOGIN
    LOGIN -->|"Com sessão"| HOME
    LOGIN -->|"Sem sessão"| LOGIN
    HOME --> LEARN
    LEARN --> LESSON
    LESSON -->|"Após concluir"| LEARN
    HOME -.-> MISSING
    MISSING --> NOTFOUND

    classDef route fill:#172554,stroke:#60A5FA,color:#FFFFFF
    classDef warning fill:#7F1D1D,stroke:#F87171,color:#FFFFFF

    class LOGIN,HOME,LEARN,LESSON route
    class MISSING,NOTFOUND warning
```

<sub>Figura 1 — Rotas documentadas e principais transições. O diagrama não representa todas as ações possíveis dentro de cada página.</sub>

## 2. Layouts

A aplicação utiliza dois níveis de layout.

| Layout | Responsabilidades |
|---|---|
| Raiz — `src/app/layout.tsx` | Define `lang="pt-BR"`, título, descrição, fonte Roboto, CSS global e [providers](architecture.md#3-composição-dos-providers). |
| Privado — `src/app/(private)/layout.tsx` | Verifica a sessão, apresenta o `Sidebar`, o botão de logout e o conteúdo da página. |

O comportamento de proteção das páginas está detalhado em [Autenticação e navegação — Proteção de páginas](authentication-and-navigation.md#3-proteção-de-páginas).

## 3. Login e autenticação

**Rota:** `/login`

**Arquivo:** `src/app/login/page.tsx`

A página reúne login, cadastro e recuperação de senha em uma única interface, alternando os formulários conforme o estado selecionado.

### Demonstração visual

<p align="center">
  <img src="assets/login.gif" width="800" alt="Demonstração animada da interface de login da Lemida." />
</p>

<sub>Figura 2 — Fluxo de login, capturado a partir da gravação fornecida.</sub>

### Comportamento

| Aspecto | Descrição |
|---|---|
| Finalidade | Login, cadastro e validação do código de recuperação, alternados na mesma página. |
| Componentes | `LoginRedirect`, `Loading`, modal global e componentes do Material UI. |
| Hooks | `useLogin`, `useRegister`, `useCreateAccessesCode`, `useValidateAccessesCode`, `useAuth`, `useModal`. |
| Dados iniciais | Nenhum, além da sessão local. |
| Parâmetros | Nenhum. |
| Carregamento | `Loading` substitui o formulário. Existe uma espera fixa de 1 segundo antes de cada operação. |
| Erro | Modal global. |
| Sucesso | Navega para `/`. |

### Estados da interface

A tela depende de três estados: `isRegister`, `isForgotPasswor` e `isInsertCode`.

| `isRegister` | `isForgotPasswor` | `isInsertCode` | Tela exibida |
|---|---|---|---|
| `false` | `false` | `false` | Login |
| `true` | `false` | `false` | Cadastro |
| `false` | `true` | `false` | Solicitação do código |
| `false` | `true` | `true` | Validação do código |

O modo selecionado não faz parte da URL. Ao recarregar a página, a interface sempre volta ao login.

### Cadastro

<p align="center">
  <img src="assets/cadastro.gif" width="800" alt="Demonstração animada da interface de cadastro da Lemida." />
</p>

<sub>Figura 3 — Fluxo de cadastro, capturado a partir da gravação fornecida.</sub>

A recuperação de senha e as demais particularidades da sessão estão descritas em [Autenticação e navegação](authentication-and-navigation.md).

## 4. Página inicial

**Rota:** `/`

**Arquivo:** `src/app/(private)/page.tsx`

A página inicial apresenta o resumo da experiência do aluno, incluindo avatar, nome, curso, progresso e conquistas.

### Comportamento

| Aspecto | Descrição |
|---|---|
| Finalidade | Apresentar avatar, nome, curso, progresso e conquistas do aluno. |
| Hooks | `useUserRole`, `useUploadStorageFile`, `useGenerateStorageFileSignedUrl`. |
| Dados | Usuário da sessão local, curso (`/userRoleRouter/findRole`) e URL do avatar (`/storage/generate-signed-url`). |
| Parâmetros | Nenhum. |
| Ação | Clicar no avatar para enviar uma imagem. |
| Carregamento | `Loading` substitui o cartão do usuário. |
| Erro ao buscar o curso | Ignorado. A interface mostra "Curso não encontrado". |
| Erro ao buscar o avatar | Registrado no console. A imagem padrão é mantida. |
| Erro de upload | `alert()` do navegador. |

### Elementos estáticos

Os seguintes elementos possuem valores fixos no código:

- O texto "60% concluido".
- Os dois polvos da barra de progresso.
- As três conquistas.
- O texto "TEM QUE BOTAR LÓGICA AINDA".

## 5. Aprendizado

**Rota:** `/aprendizado`

**Arquivo:** `src/app/(private)/aprendizado/page.tsx`

A página apresenta as fases do curso e permite abrir suas etapas para selecionar uma lição.

### Comportamento

| Aspecto | Descrição |
|---|---|
| Finalidade | Listar as fases do curso e abrir as etapas. |
| Componentes | `LearningPhaseCard`, que utiliza `StepTrail`, e `Loading`. |
| Hooks | `useUserRole` e, posteriormente, `useDataCourse`. |
| Dados | Curso do usuário; em seguida, fases e etapas do curso. |
| Parâmetros | Nenhum. |
| Ações | Abrir ou fechar uma fase, mantendo uma aberta por vez, e selecionar uma etapa. |
| Carregamento | `Loading` somente enquanto as fases são buscadas. |
| Erro nas fases | Exibe "Erro ao carregar as atividades.". |
| Erro ao buscar o curso | Ignorado. Mostra "Curso não encontrado" e nenhuma fase. |
| Lista vazia | Não possui mensagem própria. Um curso sem fases resulta em erro HTTP 400 da API. |
| Navegação | `router.push(step.route)`, utilizando o valor gravado no banco. |

O botão "AJUSTAR" não possui ação implementada.

O fluxo de fases, etapas, progresso e perfil está detalhado em [Aprendizado e perfil](learning-and-profile-flows.md).

## 6. Lições

**Rota:** `/licao?step_id=<id>`

**Arquivo:** `src/app/(private)/licao/page.tsx`

A página exibe o conteúdo de uma etapa em abas e permite registrar sua conclusão.

### Demonstração visual

<p align="center">
  <img src="assets/fluxo-dentro-da-licao.gif" width="800" alt="Demonstração animada da navegação e interação com o conteúdo de uma lição da Lemida." />
</p>

<sub>Figura 4 — Navegação dentro de uma lição, capturada a partir da gravação fornecida.</sub>

### Comportamento

| Aspecto | Descrição |
|---|---|
| Finalidade | Mostrar o conteúdo de uma etapa em abas e registrar a conclusão. |
| Componentes | `LessonImage` e `CheckQuestion`, locais à página, e `Loading`. |
| Hooks | `useGetContent`, `useStepProgress`, `useModal`. |
| Dados | Conteúdo e progresso da etapa, além de uma URL temporária para cada imagem. |
| Parâmetro | `step_id`, obrigatório na prática, mas não validado pela página. |
| Ações | Trocar de aba, avançar, responder, verificar e concluir. |
| Carregamento | `Loading` aparece abaixo das abas. O botão "Avançar" continua visível. |
| Erro ou `step_id` ausente | Não há mensagem própria. O botão "Avançar" permanece sobre uma página vazia. |
| Após concluir | Retorna para `/aprendizado`. |

### Acesso às etapas

Qualquer usuário com sessão pode abrir qualquer `step_id`: nem a página nem a API verificam se a etapa pertence ao curso desse usuário.

Essa é uma limitação importante de autorização e deve ser considerada ao avaliar a segurança do fluxo. A documentação registra o comportamento existente, sem presumir que a restrição já foi implementada.

O funcionamento detalhado do conteúdo, das abas, das imagens e do progresso está descrito em [Aprendizado e perfil](learning-and-profile-flows.md).

## 7. Fluxo de navegação

O percurso principal da aplicação pode ser resumido em três etapas: autenticação, navegação pelo curso e realização da lição.

```mermaid
flowchart LR
    AUTH["Login ou cadastro"]
    HOME["Página inicial"]
    LEARN["Fases e etapas"]
    LESSON["Conteúdo da lição"]
    DONE["Conclusão"]
    
    AUTH --> HOME
    HOME --> LEARN
    LEARN --> LESSON
    LESSON --> DONE
    DONE --> LEARN

    classDef screen fill:#172554,stroke:#60A5FA,color:#FFFFFF
    classDef completion fill:#14532D,stroke:#4ADE80,color:#FFFFFF

    class AUTH,HOME,LEARN,LESSON screen
    class DONE completion
```

<sub>Figura 5 — Percurso principal de navegação descrito para o frontend.</sub>

Este fluxo representa o percurso documentado, não uma garantia de que todas as operações estejam concluídas ou livres de erros.

---

<p align="center">
  <sub>Lemida App · Referência técnica de páginas e rotas</sub>
</p>

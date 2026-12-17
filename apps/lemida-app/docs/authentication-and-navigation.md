# Autenticação e navegação

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,typescript" alt="Next.js, React e TypeScript" />
</p>

<p align="center">
  <strong>Como a sessão é armazenada, restaurada e utilizada na navegação do Lemida.</strong>
</p>

> **Estado atual:** a sessão é mantida no navegador e utilizada para controlar a interface. O token gerado pelo backend não é validado nem enviado nas requisições. Portanto, o fluxo atual não implementa autenticação efetiva das requisições à API.

## Índice

- [1. Arquitetura da sessão](#1-arquitetura-da-sessão)
- [2. Restauração da sessão](#2-restauração-da-sessão)
- [3. Proteção de páginas](#3-proteção-de-páginas)
- [4. Login](#4-login)
- [5. Cadastro](#5-cadastro)
- [6. Recuperação de senha](#6-recuperação-de-senha-incompleta)
- [7. Logout](#7-logout)
- [8. Sessão expirada ou inválida](#8-sessão-expirada-ou-inválida)
- [9. Perfis de acesso](#9-perfis-de-acesso)

---

## 1. Arquitetura da sessão

A sessão é representada por um objeto `AuthData`, persistido no `localStorage` do navegador sob a chave `auth`.

```ts
interface AuthData {
  token: string;
  user: {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
  };
}
```

### Responsabilidades por camada

| Componente | Arquivo | Responsabilidade |
|---|---|---|
| `saveAuth`, `getAuth`, `clearAuth` | `src/lib/auth-storage.ts` | Gravar, recuperar e remover a sessão do `localStorage`. |
| `AuthProvider` | `src/contexts/AuthContext.tsx` | Manter o estado da sessão em memória. |
| `useAuth` | `src/hooks/useAuth.ts` | Disponibilizar o contexto para os componentes. |
| `useLogin` | `src/hooks/useLogin.ts` | Executar o login pela API e persistir a sessão. |

O `AuthContext` disponibiliza os estados `user`, `isAuthenticated` e `isLoading`, além das operações de contexto.

### Fluxo de persistência

```mermaid
flowchart TD
    A["Resposta do login"] --> B{"Contém token e user?"}
    B -- Não --> C["Tratar como falha"]
    B -- Sim --> D["saveAuth(AuthData)"]
    D --> E["login() no AuthContext"]
    E --> F["Atualizar estado em memória"]
    F --> G["Navegar para /"]
    
    style C fill:#fff0f0,stroke:#c53030,color:#742a2a
    style D fill:#e6f4ea,stroke:#2e7d32,color:#1b5e20
```

> **Importante:** `login()` no contexto atualiza somente o estado em memória. A persistência é responsabilidade de `useLogin`. Um novo fluxo de entrada precisa persistir a sessão e, em seguida, atualizar o contexto.

### Limitações do modelo atual

- **Presença não significa validade:** a aplicação considera o usuário autenticado quando existe uma sessão recuperável no navegador. O token não é validado, e a validade de um dia definida no backend não é verificada pelo frontend.
- **Token sem uso nas requisições:** o backend assina o token, mas nenhuma rota o exige.
- **Persistência no navegador:** os dados da sessão ficam no `localStorage`; não existe validação remota durante a restauração.
- **Estado e armazenamento são distintos:** remover a chave sem atualizar o contexto não é suficiente para sincronizar a interface.

---

## 2. Restauração da sessão

Ao iniciar a aplicação, o `AuthProvider` recupera os dados salvos no navegador e atualiza o estado de autenticação.

```mermaid
flowchart TD
    A["Aplicação inicia"] --> B["isLoading = true"]
    B --> C["isAuthenticated = false"]
    C --> D["AuthProvider chama getAuth()"]
    D --> E{"Há dados de sessão?"}
    E -- Sim --> F["Preenche user"]
    F --> G["isAuthenticated = true"]
    E -- Não --> H["Mantém usuário não autenticado"]
    G --> I["isLoading = false"]
    H --> I
    I --> J["Layout decide o conteúdo"]
    
    style D fill:#e8f1ff,stroke:#356ac3,color:#17365d
    style J fill:#f0eaff,stroke:#7652a5,color:#39245f
```

### Sequência de inicialização

1. A aplicação começa com `isLoading = true` e `isAuthenticated = false`.
2. Após a montagem, o `AuthProvider` chama `getAuth()`.
3. Se houver dados, o contexto preenche `user` e define `isAuthenticated = true`.
4. Ao concluir a restauração, define `isLoading = false`.
5. Os layouts utilizam o estado para decidir o que exibir ou para onde redirecionar.

### Comportamentos conhecidos

| Situação | Comportamento atual |
|---|---|
| Sessão presente | Recupera os dados locais e considera o usuário autenticado. |
| Sessão ausente | Mantém o estado não autenticado. |
| Nome alterado no banco | A interface continua exibindo o nome antigo até o próximo login. |
| JSON inválido em `auth` | `JSON.parse` lança um erro não tratado. |

A restauração não faz nenhuma requisição à API.

---

## 3. Proteção de páginas

A navegação utiliza dois pontos de controle no frontend: o layout privado e o componente `LoginRedirect`.

| Estado da sessão | `(private)/layout.tsx` | `login/LoginRedirect.tsx` |
|---|---|---|
| Restaurando | Exibe `Loading`. | Exibe `Loading`. |
| Sem sessão | Não exibe o conteúdo privado e executa `router.replace("/login")`. | Exibe o formulário. |
| Com sessão | Exibe a página privada. | Não exibe o formulário e executa `router.replace("/")`. |

Após o login, o destino é sempre `/`. A página que o usuário tentou acessar anteriormente não é armazenada para redirecionamento posterior.

### Fluxo de navegação

```mermaid
flowchart TD
    A["Acessar uma página"] --> B{"Sessão restaurada?"}
    B -- Não --> C["Exibir Loading"]
    C --> B
    B -- Sim --> D{"Autenticado no estado local?"}
    D -- Sim --> E{"Página de login?"}
    E -- Sim --> F["replace('/')"]
    E -- Não --> G["Exibir página privada"]
    D -- Não --> H{"Página privada?"}
    H -- Sim --> I["replace('/login')"]
    H -- Não --> J["Exibir formulário"]
    
    style G fill:#e6f4ea,stroke:#2e7d32,color:#1b5e20
    style I fill:#fff0f0,stroke:#c53030,color:#742a2a
```

> **Limite de segurança:** essa proteção controla apenas a interface. Uma pessoa pode criar a chave `auth` no navegador ou chamar a API diretamente. A proteção no frontend não substitui autenticação e autorização no backend.

---

## 4. Login

O login combina validação local, chamada à API, persistência da sessão, atualização do contexto e navegação.

### Fluxo de execução

```mermaid
sequenceDiagram
    actor U as Usuário
    participant P as Página de login
    participant H as useLogin
    participant A as API
    participant S as localStorage
    participant C as AuthContext

    U->>P: Clica em "Entrar"
    P->>P: Exibe Loading e aguarda 1 segundo
    P->>P: Valida e-mail e senha
    alt Campos vazios
        P-->>U: Exibe modal de erro
    else Campos preenchidos
        P->>H: Executa login
        H->>A: POST /auth/login
        A-->>H: token e user
        H->>H: Valida presença dos dados
        H->>S: saveAuth(AuthData)
        H-->>P: Login concluído
        P->>C: login()
        P->>P: router.push("/")
        P->>P: LoginRedirect pode executar replace("/")
    end
```

### Etapas

1. O usuário clica em **Entrar**.
2. `handleLogin` exibe `Loading` e aguarda um segundo.
3. Se o e-mail ou a senha estiverem vazios, a página abre o modal e encerra a operação.
4. `useLogin` envia `POST /auth/login`, aplicando `trim()` aos dois valores.
5. O hook exige `token` e `user` na resposta e chama `saveAuth`.
6. A página chama `login()` no contexto e executa `router.push("/")`.
7. `LoginRedirect` também reage à sessão e pode executar `router.replace("/")`.

### Tratamento de erros

| Situação | Mensagem apresentada |
|---|---|
| E-mail ou senha vazios | Modal de validação. |
| Falha HTTP | Mensagem retornada pela API, como `Senha inválida.` |
| Ausência de resposta do servidor | `Erro ao realizar login.` |

### Registro visual

O GIF abaixo foi gerado a partir de uma gravação real do fluxo da aplicação.

![Demonstração do login no Lemida](assets/login.gif)

---

## 5. Cadastro

O cadastro cria a conta e, em seguida, tenta autenticar automaticamente o usuário recém-cadastrado.

### Fluxo de execução

```mermaid
flowchart TD
    A["Seguir com cadastro"] --> B["handleRegister"]
    B --> C["Exibir Loading e aguardar 1 segundo"]
    C --> D{"Nome, sobrenome, e-mail e senha preenchidos?"}
    D -- Não --> E["Interromper validação"]
    D -- Sim --> F["POST /auth/register"]
    F --> G{"Cadastro concluído?"}
    G -- Não --> H["Exibir erro genérico"]
    G -- Sim --> I["Exibir cadastro realizado com sucesso"]
    I --> J["Login automático"]
    J --> K{"Login concluído?"}
    K -- Não --> H
    K -- Sim --> L["Limpar campos"]
    L --> M["Atualizar AuthContext"]
    M --> N["Navegar para /"]
    
    style H fill:#fff0f0,stroke:#c53030,color:#742a2a
    style N fill:#e6f4ea,stroke:#2e7d32,color:#1b5e20
```

### Etapas

1. O usuário seleciona **Seguir com cadastro**.
2. `handleRegister` exibe `Loading` e aguarda um segundo.
3. A página valida se nome, sobrenome, e-mail e senha estão preenchidos.
4. Envia `POST /auth/register` com os valores exatamente como foram digitados, sem `trim()`.
5. Exibe a mensagem `Cadastro realizado com sucesso!`.
6. Tenta fazer login automático com `email.trim()` e a senha original.
7. Limpa os campos, atualiza o contexto e navega para `/`.

### Tratamento de falhas

Qualquer falha nas etapas de cadastro ou login automático apresenta a mensagem genérica `Erro ao tentar fazer o cadastro.`, sem informar o motivo específico.

**Uma distinção importante:** se a criação da conta funcionar, mas o login automático falhar, a conta já terá sido criada, mesmo que a interface mostre uma mensagem de erro.

### Registro visual

![Demonstração do cadastro no Lemida](assets/cadastro.gif)

### Problemas conhecidos

| Problema | Consequência |
|---|---|
| E-mail repetido interrompe o processo no backend. | O fluxo de cadastro falha. |
| Espaços no e-mail ou na senha podem causar inconsistências entre cadastro e login. | A conta pode ficar inacessível. |
| A nova conta não recebe curso nem instituição automaticamente. | Não há tela ou endpoint disponível para realizar esse vínculo no fluxo atual. |

---

## 6. Recuperação de senha (incompleta)

O fluxo atual valida um código de recuperação, mas **não altera a senha do usuário**.

```mermaid
sequenceDiagram
    actor U as Usuário
    participant P as Página de login
    participant A as API
    participant E as Brevo
    participant L as Layout privado

    U->>P: Clica em "esqueci a senha"
    U->>P: Solicita recuperação
    P->>A: POST /accessesCodeRouter/CreateAccessesCode
    A->>A: Gera e armazena código
    A->>E: Envia código por e-mail
    U->>P: Informa o código
    P->>A: GET /accessesCodeRouter/validateAccessesCode
    A->>A: Marca código como usado
    A-->>P: { valid: true }
    P->>L: Navega para /
    L-->>P: Redireciona para /login
```

### Etapas

1. **esqueci a senha** muda o modo do formulário.
2. **Recuperar senha** envia `POST /accessesCodeRouter/CreateAccessesCode`.
3. O backend gera um código hexadecimal de seis caracteres, válido por 15 minutos e de uso único, e o envia por e-mail via Brevo.
4. O usuário informa o código e clica em **Validar**.
5. A página envia `GET /accessesCodeRouter/validateAccessesCode`.
6. A API marca o código como utilizado e retorna `{ "valid": true }`.
7. A página navega para `/` e mostra `Código validado com sucesso!`.
8. Como nenhuma sessão foi criada, o layout privado redireciona o usuário para `/login`.

### O que falta

- A senha não é alterada em nenhum momento.
- O endpoint `PATCH /auth/modifyPassword` existe, mas exige a senha atual e não é utilizado pelo frontend.
- Validar o código não conclui uma recuperação de senha.

---

## 7. Logout

O logout remove a sessão local e atualiza o contexto, sem realizar uma chamada ao backend.

```mermaid
flowchart LR
    A["Clique em sair"] --> B["logout()"]
    B --> C["clearAuth()"]
    C --> D["Limpar AuthContext"]
    D --> E["router.replace('/login')"]
    
    style C fill:#fff0f0,stroke:#c53030,color:#742a2a
    style E fill:#e8f1ff,stroke:#356ac3,color:#17365d
```

### Comportamento atual

- O botão do layout privado chama `logout()`.
- A chave `auth` é removida do `localStorage`.
- O contexto é limpo.
- A aplicação executa `router.replace("/login")`.
- Nenhuma requisição de logout é enviada ao backend.
- O token continua válido até expirar.
- O cache do React Query não é limpo.
- Outras abas abertas podem manter a sessão em memória até serem recarregadas.

Esses comportamentos são relevantes para a consistência dos dados exibidos e para a futura implementação de autenticação no backend.

---

## 8. Sessão expirada ou inválida

Atualmente, não há tratamento específico para sessão expirada ou token inválido.

O interceptor do Axios ajusta a mensagem de erro, mas não reage a respostas HTTP `401`. Como as rotas da API não exigem o token, esse cenário não é tratado como parte do fluxo normal da interface.

### Ajustes necessários para a autenticação no backend

Quando a API passar a exigir autenticação, será necessário, no mínimo:

1. **Enviar o token nas requisições protegidas**, por meio do cabeçalho `Authorization: Bearer <token>`, configurado em um interceptor de requisição.
2. **Tratar respostas `401`**, removendo a sessão e atualizando o `AuthContext`. Apenas apagar a chave do `localStorage` não atualiza automaticamente o estado em memória.
3. **Sincronizar o encerramento da sessão**, considerando o cache do React Query e as outras abas abertas.

Esses pontos descrevem requisitos para uma implementação futura; não representam funcionalidades já implementadas.

---

## 9. Perfis de acesso

Não existem perfis de aluno e administrador implementados no modelo atual.

Apesar do nome, `UserRole` no banco de dados apenas associa um usuário a uma instituição. O modelo não possui um campo que defina o papel ou nível de permissão do usuário.

O hook `useUserRole` retorna informações relacionadas à instituição e ao curso, mas não realiza controle de permissões.

| Recurso | Estado atual |
|---|---|
| Associação entre usuário e instituição | Representada por `UserRole`. |
| Identificação de aluno ou administrador | Não implementada. |
| Autorização por perfil nas páginas | Não implementada. |
| Autorização efetiva nas rotas da API | Não implementada pelo mecanismo de token descrito nesta documentação. |

A existência de uma sessão no frontend não deve ser interpretada como comprovação de identidade ou autorização para acessar recursos.

---

### Referências relacionadas

- [Arquitetura](architecture.md)
- [Páginas e rotas](routes-and-pages.md)
- [Aprendizado e perfil](learning-and-profile-flows.md)

---

<p align="center">
  <sub>Documentação baseada no comportamento descrito para a implementação atual do Lemida. Os diagramas representam os fluxos existentes e suas limitações, não uma arquitetura futura já implementada.</sub>
</p>
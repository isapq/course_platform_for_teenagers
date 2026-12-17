# Integração com a API

<p align="center">
  <img src="https://skillicons.dev/icons?i=typescript,react,nextjs,axios,nodejs,prisma,supabase" alt="Tecnologias utilizadas na integração do Lemida" />
</p>

<p align="center">
  <strong>Cliente HTTP, contratos de comunicação, tratamento de erros e integração entre frontend e backend.</strong>
</p>

> **Estado atual:** o frontend centraliza as requisições em uma instância do Axios, mas ainda existem limitações no tratamento de erros, na tipagem das respostas e no uso do token de autenticação.

## Índice

- [1. Cliente HTTP](#1-cliente-http)
- [2. Endpoints consumidos](#2-endpoints-consumidos)
- [3. Cadeias de chamadas](#3-cadeias-de-chamadas)
- [4. Tratamento de erros](#4-tratamento-de-erros)
- [5. Divergências entre frontend e backend](#5-divergências-entre-frontend-e-backend)
- [6. Serviços externos](#6-serviços-externos)
- [7. Limitações e pontos de atenção](#7-limitações-e-pontos-de-atenção)
- [8. Referências relacionadas](#8-referências-relacionadas)

---

## 1. Cliente HTTP

Todas as requisições do frontend utilizam a instância do Axios definida em `src/services/api.ts`.

### Configuração atual

| Propriedade | Comportamento |
|---|---|
| URL base | Definida por `NEXT_PUBLIC_API_URL`. |
| Disponibilidade da variável | Incorporada ao código do navegador durante o build. |
| Headers próprios | Nenhum configurado. |
| Token de autenticação | Não é enviado nas requisições. |
| Cookies | Não são enviados por configuração explícita; `withCredentials` não está configurado. |
| Tempo limite | Não há `timeout` configurado. |
| Interceptor de resposta | Copia `response.data.message` para `error.message` e rejeita o erro. |

### Fluxo das requisições

```mermaid
flowchart TD
    A["Página ou componente"] --> B["Hook de dados ou serviço"]
    B --> C["src/services/api.ts"]
    C --> D["Instância do Axios"]
    D --> E["NEXT_PUBLIC_API_URL"]
    E --> F["Endpoint do backend"]
    F --> G{"Resposta recebida?"}
    G -- Sim --> H["Retornar dados"]
    G -- Não --> I["Interceptor de resposta"]
    I --> J["Rejeitar erro"]
    J --> K["Tratamento no hook ou na página"]

    style C fill:#e8f1ff,stroke:#356ac3,color:#17365d
    style I fill:#fff4e5,stroke:#b7791f,color:#744210
    style K fill:#e6f4ea,stroke:#2e7d32,color:#1b5e20
```

### URL base ausente

Se `NEXT_PUBLIC_API_URL` não estiver definida, as chamadas podem ser direcionadas à própria origem do frontend e falhar.

Como a variável é incorporada durante o build, alterar sua configuração somente no ambiente de execução não garante que o bundle já gerado passe a utilizar outro endereço.

### Limitações do cliente HTTP

- Não há envio automático do token.
- Não há configuração explícita de timeout.
- Não há configuração explícita de envio de cookies.
- O interceptor padroniza a mensagem de erro, mas não implementa tratamento específico para respostas `401`.
- As respostas dos serviços não possuem tipagem consistente; os hooks utilizam `any`, com exceção da estrutura `AuthData`.

---

## 2. Endpoints consumidos

Esta tabela documenta o uso dos endpoints pelo frontend.

### Autenticação e recuperação de conta

| Serviço | Requisição | Resposta de sucesso | Utilização |
|---|---|---|---|
| `login` | `POST /auth/login` — `{ email, password }` | `200 { token, user }` | Login e pós-cadastro. |
| `register` | `POST /auth/register` — `{ first_name, last_name, email, password }` | `201 { id, first_name, email }` | Cadastro. |
| `createAccessesCode` | `POST /accessesCodeRouter/CreateAccessesCode` — `{ email }` | `201 { message }` | Solicitação de recuperação. |
| `validateAccessesCode` | `GET /accessesCodeRouter/validateAccessesCode?email=&code=` | `200 { valid: true }` | Validação do código de recuperação. |

### Curso e aprendizagem

| Serviço | Requisição | Resposta de sucesso | Utilização |
|---|---|---|---|
| `userRole` | `GET userRoleRouter/findRole?user_id=` | `200 { institution_id, institution_name, course_id, course_name, course_is_active }` | Página inicial e aprendizado. |
| `findDataCourse` | `GET /dataCourse/findDataCourse?course_id=` | `200 { dataCourse: [{ id, phase, title, image, course_id, steps: [...] }] }` | Carregamento das fases. |
| `getStepContent` | `GET /stepContent/findStepContent?step_id=` | `200 { organizerContent: { [aba]: item[] } }` | Conteúdo das lições. |
| `findStepProgress` | `GET /stepProgress/findStepProgress?step_id=&user_id=` | `200 { stepProgress: registro ou null }` | Consulta de progresso; o resultado não é utilizado pela página. |
| `createStepProgress` | `POST /stepProgress/createStepProgress` — `{ step_id, user_id }` | `200 { stepProgress }` | Conclusão de etapas. |

### Armazenamento e interações

| Serviço | Requisição | Resposta de sucesso | Utilização |
|---|---|---|---|
| `generateStorageFileSignedUrl` | `POST /storage/generate-signed-url` — `{ filePath }` | `200 { message, signedUrl }` | Avatar e imagens das lições. |
| `uploadStorageFile` | `POST /storage/upload-file` — `FormData` com `file` e `filePath` | `201 { message, file }` | Envio de avatar. |
| `listStorageFiles` | `GET /storage/list-files?folderPath=` | `200 { files }` | Sem uso no frontend atual. |
| `deleteStorageFile` | `DELETE /storage/delete-file` — `{ filePath }` | `200 { message, data }` | Sem uso no frontend atual. |
| `createInteraction` | `POST /interactions/createInteraction` — `{ step_id, user_id, action }` | `200 { interaction }` | Sem uso no frontend atual. |

Os códigos e formatos de resposta acima correspondem ao contrato descrito para a implementação atual; não representam validação independente dos endpoints nesta revisão documental.

### Endpoints existentes sem serviço no frontend

| Endpoint | Situação |
|---|---|
| `PATCH /auth/modifyPassword` | Existe no backend, mas não é utilizado pelo frontend. |
| `GET /storage/test-connection` | Existe no backend, mas não é utilizado pelo frontend. |

### Observação sobre a URL de `userRole`

O serviço `userRole` utiliza `userRoleRouter/findRole` sem uma barra inicial. De acordo com o comportamento descrito, isso não impede a montagem correta da URL pelo Axios.

---

## 3. Cadeias de chamadas

Esta seção relaciona as ações visíveis na interface às funções, hooks, serviços e endpoints envolvidos.

```mermaid
flowchart TD
    subgraph AUTH["Autenticação"]
        A["LoginPage.handleLogin"] --> B["useLogin"]
        B --> C["login"]
        C --> D["POST /auth/login"]
        D --> E["saveAuth + AuthContext.login"]
        E --> F["Navegação para /"]
    end

    subgraph COURSE["Curso e fases"]
        G["Home ou aprendizado"] --> H["useUserRole"]
        H --> I["userRole"]
        I --> J["GET findRole"]
        J --> K["userRoleData"]
        K --> L["useDataCourse"]
        L --> M["GET findDataCourse"]
        M --> N["Ordenação e LearningPhaseCard"]
    end

    subgraph LESSON["Lições"]
        O["Página de lição"] --> P["useGetContent"]
        P --> Q["getStepContent"]
        Q --> R["GET findStepContent"]
        R --> S["Ordenação e renderização das abas"]
    end

    subgraph STORAGE["Armazenamento"]
        T["LessonImage"] --> U["generateStorageFileSignedUrl"]
        U --> V["POST generate-signed-url"]
        V --> W["next/image"]
        X["Home.handleSendAvatar"] --> Y["useUploadStorageFile"]
        Y --> Z["uploadStorageFile"]
        Z --> AA["POST upload-file"]
        AA --> AB["Prévia local"]
    end

    subgraph PROGRESS["Progresso"]
        AC["licao.handleCompleteActivity"] --> AD["useStepProgress.newStepProgress"]
        AD --> AE["createStepProgress"]
        AE --> AF["POST createStepProgress"]
        AF --> AG["/aprendizado"]
    end

    style AUTH fill:#eef5ff,stroke:#356ac3,color:#17365d
    style COURSE fill:#eefaf0,stroke:#2e7d32,color:#1b5e20
    style LESSON fill:#f4efff,stroke:#7652a5,color:#39245f
    style STORAGE fill:#fff8e8,stroke:#b7791f,color:#744210
    style PROGRESS fill:#fff0f0,stroke:#c53030,color:#742a2a
```

### Resumo operacional

| Ação | Cadeia de chamadas |
|---|---|
| Entrar | `LoginPage.handleLogin` → `useLogin` → `login` → `POST /auth/login` → `saveAuth` e `AuthContext.login` → `/`. |
| Consultar curso | `Home` ou `aprendizado` → `useUserRole` → `userRole` → `GET findRole` → `userRoleData`. |
| Carregar fases | `aprendizado` → `useDataCourse` → `findDataCourse` → `GET findDataCourse` → ordenação → `LearningPhaseCard`. |
| Abrir lição | `licao` → `useGetContent` → `getStepContent` → `GET findStepContent` → ordenação e abas. |
| Exibir imagem | `LessonImage` → `generateStorageFileSignedUrl` → `POST generate-signed-url` → `next/image`. |
| Concluir etapa | `licao.handleCompleteActivity` → `useStepProgress.newStepProgress` → `createStepProgress` → `POST createStepProgress` → `/aprendizado`. |
| Enviar avatar | `Home.handleSendAvatar` → `useUploadStorageFile` → `uploadStorageFile` → `POST upload-file` → prévia local. |

---

## 4. Tratamento de erros

O backend normalmente retorna um objeto no formato `{ "message": "..." }` para comunicar erros conhecidos, conforme o contrato descrito.

### Comportamento da API

| Situação | Comportamento descrito |
|---|---|
| Erro conhecido | Normalmente retorna status `400` com uma mensagem. |
| Recurso inexistente | Também pode retornar `400`, em vez de `404`. |
| Falha no upload ou na exclusão de arquivos | Retorna `500`. |
| Erro interno do banco de dados | Detalhes técnicos podem chegar no campo `message`. |

O interceptor do Axios copia `response.data.message` para `error.message` e rejeita a operação. Como o frontend pode exibir essa mensagem diretamente, erros internos do backend podem acabar expostos ao usuário.

### Como os erros aparecem na interface

| Origem | Tratamento atual |
|---|---|
| Login e recuperação | Modal com a mensagem da API. |
| Cadastro | Modal com mensagem genérica. |
| Consulta do curso do usuário | Erro ignorado. |
| Carregamento das fases | Texto genérico na página. |
| Carregamento do conteúdo da lição | Erro ignorado. |
| Conclusão de etapa | Modal; falha sem resposta não é tratada corretamente. |
| Upload de avatar | `alert()`, sem apresentar o motivo específico. |

### Falha HTTP versus falha de rede

É importante distinguir uma resposta de erro do servidor de uma falha em que não existe resposta HTTP.

- **Erro HTTP:** o servidor respondeu, e o objeto de erro pode conter `response.data.message`.
- **Falha de rede ou ausência de resposta:** `error.response` pode ser `undefined`; nesse caso, não há mensagem HTTP disponível.

Por isso, código novo deve verificar a existência da resposta antes de acessar seus dados.

### Exemplo de tratamento defensivo

```ts
try {
  await newStepProgress();
} catch (error) {
  // A mensagem pode vir da API ou do próprio Axios.
  openModal(
    error instanceof Error
      ? error.message
      : "Erro inesperado.",
    "error"
  );
  return;
}
```

Esse exemplo ilustra uma abordagem defensiva para código novo. Ele não implica que todos os fluxos existentes já utilizem esse padrão.

---

## 5. Divergências entre frontend e backend

As diferenças de contrato e comportamento podem produzir falhas que não são evidentes apenas pela leitura dos tipos ou pela renderização da interface.

| Ponto | Frontend | Backend | Consequência |
|---|---|---|---|
| Token | Armazena, mas não envia. | Assina, mas não exige. | Todas as rotas permanecem públicas em relação a esse mecanismo. |
| Cadastro duplicado | Espera uma resposta de erro. | Lança um erro sem tratamento. | O processo da API pode encerrar. |
| `action` | Interface com quatro chaves. | Espera uma string do enum `ActionType`. | Um objeto enviado pelo frontend pode ser recusado; o contrato deveria utilizar uma união de strings se essa for a intenção. |
| ID da fase | Utiliza `number`. | Utiliza UUID representado por `string`. | O tipo está incorreto no frontend, embora isso não impeça necessariamente a execução. |
| Progresso inexistente | Verifica se a resposta está vazia. | Retorna `{ stepProgress: null }`. | A condição de ausência de registro pode não ser reconhecida. |
| Ordem das etapas | Pressupõe que os dados já estejam ordenados. | Consulta sem ordenação definida. | A ordem não é garantida. |
| `course_is_active` | Ignora o campo. | Retorna o campo. | Cursos inativos podem ser exibidos normalmente. |
| Tipo `video` | Não renderiza o vídeo. | Aceita o tipo. | O conteúdo não é exibido no frontend. |
| Caminho da imagem | Repassa o valor recebido. | Não remove a barra inicial ao assinar a URL. | A imagem pode não ser encontrada. |

### Tipagem das respostas

Com exceção de `AuthData`, as respostas não possuem tipagem consistente e os hooks utilizam `any`.

Isso reduz a capacidade do TypeScript de identificar incompatibilidades entre o contrato da API e o código do frontend durante o desenvolvimento. Campos ausentes ou formatos inesperados podem gerar erros somente em execução.

---

## 6. Serviços externos

O frontend não utiliza SDKs de serviços externos diretamente para executar as operações de negócio documentadas. A integração principal acontece por meio da API do backend.

| Serviço | Camada de integração | Finalidade |
|---|---|---|
| Supabase Storage | Backend e acesso às URLs temporárias no navegador | Armazenamento de arquivos e exibição de imagens. |
| Brevo | Backend | Envio de e-mails, incluindo códigos de recuperação. |
| Axios | Frontend | Comunicação HTTP com a API. |

### Fluxo de acesso a imagens

```mermaid
sequenceDiagram
    participant F as Frontend
    participant A as API
    participant S as Supabase Storage

    F->>A: Solicita URL assinada
    A->>S: Solicita acesso ao arquivo
    S-->>A: URL temporária
    A-->>F: signedUrl
    F->>S: Baixa imagem pela URL assinada
```

As URLs assinadas têm validade de **300 segundos** e não são renovadas automaticamente. Uma imagem que já foi carregada pode continuar visível, mas a URL temporária não deve ser tratada como um endereço permanente.

---

## 7. Limitações e pontos de atenção

| Área | Limitação |
|---|---|
| Configuração | A URL base depende de `NEXT_PUBLIC_API_URL` estar corretamente definida durante o build. |
| Autenticação | O token não é enviado nem exigido pelas rotas. |
| Resiliência | Não há timeout configurado no cliente HTTP. |
| Erros | Os tratamentos variam entre hooks e páginas. |
| Tipagem | Respostas frequentemente utilizam `any`. |
| Contratos | Existem divergências entre os tipos esperados no frontend e os dados do backend. |
| Aprendizado | A ordem das etapas não é garantida pela API. |
| Armazenamento | URLs assinadas expiram após 300 segundos e não são renovadas automaticamente. |
| Segurança | Mensagens internas do backend podem ser apresentadas diretamente ao usuário. |

Essas limitações devem ser consideradas ao modificar os serviços, adicionar endpoints ou alterar o comportamento das páginas. A correção de um contrato precisa ser avaliada nas duas camadas para evitar regressões.

---

## 8. Referências relacionadas

- [Arquitetura do frontend](architecture.md)
- [Páginas e rotas](routes-and-pages.md)
- [Autenticação e navegação](authentication-and-navigation.md)
- [Aprendizado e perfil](learning-and-profile-flows.md)

---

<p align="center">
  <sub>Referência técnica da integração do Lemida. Os contratos e comportamentos descritos refletem as informações fornecidas sobre a implementação atual e devem ser conferidos no código antes de alterações estruturais.</sub>
</p>
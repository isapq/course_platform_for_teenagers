# Aprendizado e perfil

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,typescript,prisma,supabase" alt="Tecnologias utilizadas no Lemida" />
</p>

<p align="center">
  <strong>Fluxo de aprendizagem, renderização das lições, registro de progresso e gerenciamento de avatar.</strong>
</p>

> **Escopo:** este documento descreve o comportamento atual do frontend e sua integração com a API. Os diagramas representam os fluxos existentes, incluindo suas limitações conhecidas, e não funcionalidades futuras.

## Índice

- [1. Modelo de dados](#1-modelo-de-dados)
- [2. Carregamento do curso e das fases](#2-carregamento-do-curso-e-das-fases)
- [3. Abertura das fases e seleção de etapas](#3-abertura-das-fases-e-seleção-de-etapas)
- [4. Carregamento e renderização das lições](#4-carregamento-e-renderização-das-lições)
- [5. Tipos de conteúdo](#5-tipos-de-conteúdo)
- [6. Imagens e armazenamento](#6-imagens-e-armazenamento)
- [7. Perguntas de verificação](#7-perguntas-de-verificação)
- [8. Avanço e conclusão de atividades](#8-avanço-e-conclusão-de-atividades)
- [9. Avatar e armazenamento de arquivos](#9-avatar-e-armazenamento-de-arquivos)
- [10. Limitações conhecidas](#10-limitações-conhecidas)

---

## 1. Modelo de dados

A experiência de aprendizagem é organizada em cursos, fases, etapas, conteúdos e registros de conclusão.

```text
Course
└── CourseItems
    ├── phase
    ├── title
    ├── image
    └── Steps
        ├── title
        ├── route
        ├── StepContent
        │   ├── type
        │   ├── index_tab
        │   ├── order
        │   ├── text
        │   ├── content
        │   └── label
        └── StepProgress
            └── step_id + user_id (únicos)
```

### Responsabilidade de cada entidade

| Entidade | Responsabilidade |
|---|---|
| `Course` | Representa o curso. |
| `CourseItems` | Organiza as fases do curso, incluindo título, identificação da fase e imagem. |
| `Steps` | Representa as etapas disponíveis em cada fase. |
| `StepContent` | Armazena os elementos exibidos nas abas de uma lição. |
| `StepProgress` | Registra a conclusão de uma etapa por usuário. |

O registro de progresso utiliza a combinação `step_id` + `user_id` como identificador único da conclusão, impedindo que o mesmo usuário registre a mesma etapa mais de uma vez.

---

## 2. Carregamento do curso e das fases

**Página:** `src/app/(private)/aprendizado/page.tsx`

A página de aprendizado depende da identificação do usuário e do curso associado a ele antes de carregar as fases e respectivas etapas.

### Fluxo de carregamento

```mermaid
sequenceDiagram
    participant P as Página de aprendizado
    participant A as Auth local
    participant R as useUserRole
    participant API as API
    participant C as useDataCourse
    participant UI as Interface

    P->>A: getAuth()
    A-->>P: user.id
    P->>R: Consultar vínculo do usuário
    R->>API: GET userRoleRouter/findRole
    API-->>R: course_id e course_name
    R-->>P: Dados do curso
    P->>C: Consultar fases quando course_id existir
    C->>API: GET /dataCourse/findDataCourse
    API-->>C: { dataCourse: [...] }
    C-->>P: Fases e etapas
    P->>P: Ordenar fases por phase
    P->>UI: Renderizar LearningPhaseCard
```

### Etapas

1. A página obtém `user.id` por meio de `getAuth()`.
2. `useUserRole(user.id)` consulta `GET userRoleRouter/findRole` e retorna `course_id` e `course_name`.
3. Quando `course_id` está disponível, `useDataCourse` consulta `GET /dataCourse/findDataCourse`.
4. A API retorna `{ dataCourse: [...] }`, contendo as fases e seus arrays de `steps`.
5. A página ordena as fases por `phase`, usando `localeCompare` com a localidade `pt-BR`.
6. Cada fase é representada por um `LearningPhaseCard`.

### Cuidados com os dados

| Comportamento | Consequência |
|---|---|
| Ordenação textual de `phase` | `Fase 10` aparece antes de `Fase 2`. |
| Etapas sem ordenação definida pela API | A ordem depende dos dados recebidos. |
| `sort` aplicado diretamente ao array do estado | O array original é modificado. |
| Consulta de etapas por `steps.course_id`, campo opcional | Etapas sem esse valor podem não aparecer, mesmo estando associadas a uma fase. |
| Usuário sem instituição ou curso vinculado | A primeira consulta falha e nenhuma fase é exibida, sem explicação na interface. |

A renderização depende, portanto, não apenas da existência do usuário, mas também da consistência dos vínculos entre usuário, instituição, curso, fases e etapas.

---

## 3. Abertura das fases e seleção de etapas

O estado `openActivityId` identifica a fase atualmente aberta. Quando uma fase é expandida, a anterior é fechada.

O componente `LearningPhaseCard` apresenta as etapas por meio de `StepTrail`, responsável pela representação visual da trilha de aprendizagem.

### Seleção de uma etapa

Ao clicar no ícone de uma etapa, a aplicação executa:

```ts
router.push(item.route);
```

O card não acrescenta automaticamente o identificador da etapa à rota. Por isso, o campo `route` precisa estar armazenado no banco de dados com a URL completa esperada pela página de lição.

```text
/licao?step_id=<id-da-etapa>
```

### Implicações

- O código não valida se `route` contém o formato esperado.
- Uma rota incompleta pode abrir uma lição vazia.
- Todas as etapas ficam disponíveis para seleção.
- Não existe bloqueio de acesso baseado na ordem das etapas.
- A interface não indica quais etapas já foram concluídas.

A navegação depende, assim, da consistência dos valores de `route` cadastrados no banco.

---

## 4. Carregamento e renderização das lições

**Página:** `src/app/(private)/licao/page.tsx`

A página utiliza o parâmetro de consulta `step_id` para identificar a etapa cujo conteúdo será exibido.

### Fluxo de carregamento

```mermaid
flowchart TD
    A["Acessar /licao?step_id=..."] --> B["useSearchParams"]
    B --> C["Obter step_id"]
    C --> D["useGetContent(step_id)"]
    D --> E["GET /stepContent/findStepContent"]
    E --> F["Receber organizerContent"]
    F --> G["Ordenar abas numericamente"]
    G --> H["Ordenar itens por order"]
    H --> I["Renderizar conteúdo da aba atual"]
    C --> J["useStepProgress"]
    J --> K["GET /stepProgress/findStepProgress"]
    K --> L["Resultado consultado, mas não utilizado pela página"]
    
    style I fill:#e6f4ea,stroke:#2e7d32,color:#1b5e20
    style L fill:#fff4e5,stroke:#b7791f,color:#744210
```

### Etapas

1. A página lê `step_id` por meio de `useSearchParams`.
2. `useGetContent(step_id)` chama `GET /stepContent/findStepContent`.
3. A API retorna o conteúdo agrupado por aba:

```json
{
  "organizerContent": {
    "1": [],
    "2": []
  }
}
```

4. A página ordena numericamente as abas e ordena seus itens por `order`.
5. A quantidade de abas é calculada a partir do número de valores distintos de `index_tab`.
6. A aba atual exibe os elementos cujo `index_tab` corresponde a `tab + 1`.

Em paralelo, `useStepProgress` consulta `GET /stepProgress/findStepProgress`, mas a página não utiliza o resultado dessa consulta.

### Restrição de `index_tab`

A implementação pressupõe que os índices das abas comecem em `1` e sejam contínuos.

Por exemplo, se o conteúdo possuir apenas as abas `1` e `3`, a interface calcula duas abas, mas tenta renderizar os índices `1` e `2`. A segunda aba fica vazia e o conteúdo da terceira não é exibido.

---

## 5. Tipos de conteúdo

Os elementos de `StepContent` são renderizados de acordo com o campo `type`. Todos exibem `text` como título, exceto o tipo `spacing`.

| Tipo | Utilização de `content` | Comportamento atual |
|---|---|---|
| `reading` | HTML | Inserido com `dangerouslySetInnerHTML`, sem sanitização. |
| `writing` | Não utilizado; `label` fornece o rótulo. | Exibe um campo de texto com várias linhas. O texto digitado não é salvo nem enviado. |
| `image` | Caminho do arquivo no armazenamento. | `LessonImage` solicita uma URL temporária. |
| `check` | JSON com a pergunta e as opções. | Renderizado por `CheckQuestion`. |
| `spacing` | Não utilizado. | Exibe uma faixa azul com o conteúdo de `text`. |
| `video` | Ignorado. | O vídeo não é implementado; apenas o título aparece. |

O campo `input_size` existe na API, mas não é utilizado pelo frontend.

### Cuidados ao renderizar HTML

O conteúdo do tipo `reading` é inserido diretamente na página com `dangerouslySetInnerHTML`, sem sanitização.

Isso significa que a aplicação não realiza uma etapa própria de sanitização desse HTML antes da renderização. A origem e a confiabilidade do conteúdo precisam ser consideradas ao avaliar esse fluxo.

### Como adicionar um novo tipo

A implementação exige duas alterações principais:

1. Adicionar o novo valor ao enum `StepContentType` no backend e criar a migration correspondente.
2. Implementar um novo bloco condicional de renderização na página de lição.

Adicionar o tipo apenas no frontend não é suficiente para que ele seja reconhecido pelo modelo de dados da API.

---

## 6. Imagens e armazenamento

O componente `LessonImage` transforma o caminho armazenado no conteúdo em uma URL temporária para exibição da imagem.

### Fluxo de carregamento

```mermaid
sequenceDiagram
    participant P as Página de lição
    participant I as LessonImage
    participant API as API
    participant S as Supabase Storage

    P->>I: Caminho da imagem
    I->>API: POST /storage/generate-signed-url
    API->>S: Solicitar acesso temporário
    S-->>API: URL assinada
    API-->>I: signedUrl
    I->>I: Renderizar com next/image e unoptimized
```

### Comportamento atual

- `LessonImage` envia o caminho para `POST /storage/generate-signed-url`.
- A URL retornada em `signedUrl` é utilizada no componente `next/image` com `unoptimized`.
- A URL temporária possui validade de 300 segundos.
- Se a solicitação falhar, a interface exibe `Não foi possível carregar a imagem.`

### Formato do caminho

O caminho deve ser armazenado **sem barra inicial**.

Exemplo esperado:

```text
images/courses/exemplo.png
```

Caminhos que começam com `/` estão falhando no ambiente atual.

---

## 7. Perguntas de verificação

O tipo `check` utiliza o campo `content` para armazenar a pergunta, as opções e a resposta correta.

### Formato esperado

```json
{
  "options": [
    "Opção A",
    "Opção B"
  ],
  "correctAnswer": "Opção A"
}
```

### Fluxo de resposta

```mermaid
flowchart TD
    A["Exibir pergunta"] --> B["Usuário seleciona uma opção"]
    B --> C["Habilitar Verificar resposta"]
    C --> D["Comparar com correctAnswer"]
    D --> E{"Texto exatamente igual?"}
    E -- Sim --> F["Resposta correta!"]
    E -- Não --> G["Resposta incorreta. Tente novamente."]
    F --> H["Trocar opção limpa o resultado"]
    G --> H
    
    style F fill:#e6f4ea,stroke:#2e7d32,color:#1b5e20
    style G fill:#fff0f0,stroke:#c53030,color:#742a2a
```

### Comportamento atual

1. O usuário seleciona uma opção.
2. O botão **Verificar resposta** é habilitado.
3. A resposta selecionada é comparada com `correctAnswer` por igualdade exata de texto.
4. A página apresenta `Resposta correta!` ou `Resposta incorreta. Tente novamente.`.
5. Ao trocar a opção, o resultado anterior é limpo.

### Limitações

- A verificação é exclusivamente visual.
- A resposta selecionada não é enviada nem salva.
- Não há limite de tentativas.
- Responder à pergunta não é obrigatório para concluir a etapa.
- A resposta correta é enviada ao navegador junto com o conteúdo.
- JSON inválido ou `content` nulo pode interromper a renderização da página inteira.

---

## 8. Avanço e conclusão de atividades

A navegação entre abas e o registro de conclusão são operações diferentes.

### Avançar entre abas

O botão **Avançar** incrementa o índice da aba em uma unidade e rola a página para o topo. Também é possível clicar diretamente em qualquer aba, sem exigir uma sequência específica.

### Concluir atividade

O botão **Concluir atividade** aparece na última aba e executa `handleCompleteActivity`.

```mermaid
sequenceDiagram
    actor U as Usuário
    participant P as Página de lição
    participant H as useStepProgress
    participant API as API
    participant N as Navegação

    U->>P: Clica em Concluir atividade
    P->>H: newStepProgress()
    H->>API: POST /stepProgress/createStepProgress
    API->>API: Verificar unicidade de step_id + user_id

    alt Primeira conclusão
        API-->>H: Sucesso
        H-->>P: Operação concluída
        P->>N: Navegar para /aprendizado
    else Etapa já concluída
        API-->>H: Erro HTTP
        H-->>P: Mensagem da API
        P->>P: Exibir modal
        P->>N: Navegar para /aprendizado
    else Sem resposta do servidor
        H-->>P: Tratamento de erro falha
        Note over P,N: Não há mensagem nem navegação
    end
```

### Etapas do registro

1. `newStepProgress()` envia `POST /stepProgress/createStepProgress` com `step_id` e `user_id`.
2. A API recusa uma nova conclusão quando já existe um registro para o mesmo par.
3. Em caso de sucesso, a aplicação navega para `/aprendizado`.
4. Em caso de erro HTTP, o modal exibe a mensagem da API e a navegação também acontece.
5. Se não houver resposta do servidor, o tratamento de erro falha: não há mensagem nem navegação.

### Resultado por cenário

| Situação | Resultado para o usuário |
|---|---|
| Primeira conclusão | Retorna para `/aprendizado`, sem mensagem de sucesso. |
| Etapa já concluída | Exibe `Esta etapa já foi concluída anteriormente.` e retorna. |
| Outro erro da API | Exibe a mensagem da API e retorna, mesmo sem salvar a conclusão. |
| API indisponível | Nada acontece na interface. |

### Limitações do progresso

- O botão não é desabilitado durante o envio.
- A página `/aprendizado` não apresenta o progresso registrado.
- A consulta de `useStepProgress` na página de lição não é utilizada para atualizar a interface.
- A ação `finish_step` não é registrada nas interações.
- `useInteractions` existe, mas não é utilizado.

Portanto, o registro de conclusão existe na API, mas ainda não está integrado a uma experiência visual completa de acompanhamento do progresso.

### Registro visual

![Fluxo de interação dentro de uma lição](assets/fluxo-dentro-da-licao.gif)

---

## 9. Avatar e armazenamento de arquivos

O Lemida não possui uma página de perfil nem edição de dados pessoais implementada. O recurso disponível nessa área é o envio de avatar, localizado em `src/app/(private)/page.tsx`.

### 9.1. Carregamento do avatar

A função `handleExistAvatar` solicita uma URL temporária para o caminho:

```text
avatars/<user.id>/avatar
```

Se a solicitação falhar — inclusive quando o usuário nunca enviou um avatar —, o erro é registrado no console e a interface mantém a imagem padrão.

### 9.2. Envio do avatar

O fluxo começa quando o usuário clica na imagem. Um elemento `<input type="file">` transparente fica sobreposto ao avatar para permitir a seleção do arquivo.

A função `handleSendAvatar` aplica as validações abaixo:

| Validação | Frontend | Backend |
|---|---|---|
| Tipo do arquivo | Exige MIME iniciado por `image/`. | Não valida o MIME. |
| Tamanho | Até 5 MB. | Até 5 MB, por meio do Multer. |
| Extensão | `jpg`, `jpeg`, `png` ou `webp`. | Não valida a extensão. |
| Caminho | Fixo, contendo o ID do usuário. | Aceita qualquer texto não vazio. |

### Fluxo de upload

```mermaid
sequenceDiagram
    actor U as Usuário
    participant P as Página inicial
    participant V as Validação
    participant API as API
    participant S as Supabase Storage

    U->>P: Clica no avatar
    P->>P: Abre seletor de arquivos
    U->>P: Seleciona imagem
    P->>V: handleSendAvatar
    V->>V: Validar tipo, tamanho e extensão
    V->>API: POST /storage/upload-file (FormData)
    Note over V,API: Campos: file e filePath
    API->>S: Gravar arquivo
    S-->>API: Resultado do upload
    API-->>P: Resposta da operação
    P->>P: URL.createObjectURL(file)
    P->>U: Exibir imagem local
```

### Comportamento durante o envio

1. O frontend valida o arquivo selecionado.
2. Envia `file` e `filePath` como `FormData` para `POST /storage/upload-file`.
3. A API grava o arquivo no Supabase Storage.
4. A página utiliza `URL.createObjectURL` para exibir a imagem localmente.
5. Durante o envio, o campo fica desabilitado, sem outro indicador visual de progresso.
6. Os erros são apresentados por meio de `alert()`.

### Limitação: avatar enviado uma única vez

O caminho é fixo e o backend não permite sobrescrever o arquivo existente. Por isso, uma segunda tentativa de upload falha e apresenta apenas `Erro:`.

---

## 10. Limitações conhecidas

| Área | Problema |
|---|---|
| Conteúdo das lições | JSON inválido ou conteúdo nulo em perguntas pode interromper a página. |
| Conteúdo das lições | Tipo `video` não implementado. |
| Aprendizado | Ordenação textual coloca `Fase 10` antes de `Fase 2`. |
| Conclusão | Falha sem resposta do servidor não apresenta mensagem nem navega. |
| Imagens | Caminhos com barra inicial falham no ambiente atual. |
| Avatar | O backend não permite sobrescrever o avatar existente. |

### Referências relacionadas

- [Arquitetura](architecture.md)
- [Páginas e rotas](routes-and-pages.md)
- [Autenticação e navegação](authentication-and-navigation.md)

---

<p align="center">
  <sub>Documentação do comportamento atual do Lemida. As limitações descritas permanecem registradas para orientar manutenção, evolução técnica e validação futura.</sub>
</p>
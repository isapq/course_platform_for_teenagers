# Hooks e estado

Este documento descreve como o Lemida gerencia estado, sessão, requisições assíncronas e dados de interface. O objetivo é documentar o comportamento atual do frontend, incluindo as estratégias de carregamento, as limitações dos hooks e os pontos em que o estado da interface pode divergir dos dados persistidos.

## Visão geral

O frontend combina três estratégias principais de gerenciamento de estado:

- **Estado local do React:** formulários, abas, fases abertas e dados carregados por hooks próprios.
- **Context API:** compartilhamento da sessão e do controle de modais.
- **React Query:** gerenciamento de operações relacionadas a arquivos, por meio de queries e mutations.

```mermaid
flowchart TD
    A["Estado da aplicação"] --> B["Context API"]
    A --> C["Estado local do React"]
    A --> D["React Query"]

    B --> B1["Sessão de usuário"]
    B --> B2["Modais"]

    C --> C1["Curso e etapas"]
    C --> C2["Conteúdo e progresso"]
    C --> C3["Formulários e navegação"]

    D --> D1["Upload de arquivos"]
    D --> D2["URLs temporárias"]
    D --> D3["Listagem e exclusão"]

    style B fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C fill:#dcfce7,stroke:#16a34a,color:#14532d
    style D fill:#fef3c7,stroke:#d97706,color:#78350f
```

## Onde cada estado fica

| Estado | Gerenciamento | Duração |
|---|---|---|
| Sessão | `localStorage`, chave `auth`, e `AuthContext` | Até o logout |
| Modal | `ModalProvider` | Enquanto a aplicação estiver aberta |
| Curso, fases, conteúdo e progresso | `useState` dentro de cada hook | Até sair da página |
| Arquivos | React Query | Mutations sem cache de resultado |
| Formulários, abas e fase aberta | `useState` da página | Até sair da página |
| Texto de `writing` | Somente no elemento HTML | Até o campo ser removido |

O `sessionStorage` não é utilizado.

Como a maior parte dos dados fica em estado local, a navegação entre páginas pode provocar novas requisições. Por exemplo, ao navegar de `/` para `/aprendizado`, o curso do usuário é buscado novamente. Ao voltar de uma lição, as fases também são carregadas novamente.

Essa estratégia mantém os dados atualizados por meio de novas consultas, mas gera requisições repetidas e não preserva o estado local entre páginas.

## React Query

### Configuração

O `QueryProvider` cria um `QueryClient` com as opções padrão da biblioteca:

- **Stale time:** os dados são considerados antigos imediatamente.
- **Tentativas em queries:** até três novas tentativas.
- **Tentativas em mutations:** nenhuma nova tentativa.

Na prática, uma query pode ser executada novamente conforme o comportamento de montagem e atualização dos componentes, enquanto uma mutation com falha não é repetida automaticamente.

### Hooks relacionados a arquivos

| Hook | Tipo | Chave ou invalidação | Situação |
|---|---|---|---|
| `useListStorageFiles(folderPath)` | Query | `["storageFiles", folderPath]` | Não utilizado |
| `useUploadStorageFile()` | Mutation | Invalida `["storageFiles"]` | Utilizado no avatar |
| `useGenerateStorageFileSignedUrl()` | Mutation | Nenhuma | Utilizado no avatar |
| `useDeleteStorageFile()` | Mutation | Invalida `["storageFiles"]` | Não utilizado |

Como nenhuma tela lista arquivos, a invalidação de `["storageFiles"]` não produz efeito visível atualmente.

A prévia do avatar é atualizada manualmente pela página, em vez de depender de uma listagem de arquivos mantida pelo React Query.

## Hooks de sessão

### `useAuth()`

<texto>Arquivo: `src/hooks/useAuth.ts`</texto>

Responsável por expor o estado compartilhado de autenticação.

**Retorno:**

| Propriedade ou método | Responsabilidade |
|---|---|
| `user` | Usuário da sessão |
| `isAuthenticated` | Indica se o usuário está autenticado |
| `isLoading` | Indica se a inicialização da sessão está em andamento |
| `login(auth)` | Atualiza o contexto com os dados de autenticação |
| `logout()` | Encerra a sessão |

O hook lança um erro quando utilizado fora do `AuthProvider`.

É utilizado pelo layout privado, pelo `LoginRedirect` e pela `LoginPage`.

### `useLogin()`

<texto>Arquivo: `src/hooks/useLogin.ts`</texto>

Responsável por executar o login por meio da API e persistir os dados recebidos.

O método `login(email, password)`:

1. Chama o serviço de autenticação.
2. Valida a presença de `token` e `user`.
3. Grava os dados no `localStorage`.

**Limitação importante:** o hook não atualiza o contexto de autenticação. Depois de obter a resposta, também é necessário chamar `useAuth().login(response)` para atualizar o estado compartilhado.

O hook não possui estado próprio de carregamento ou erro. As falhas são propagadas para quem o utiliza.

### `useRegister()`, `useCreateAccessesCode()` e `useValidateAccessesCode()`

Esses hooks encapsulam chamadas aos respectivos serviços e propagam os erros sem manter estado próprio.

São utilizados somente em `LoginPage`.

O `useRegister()` não cria uma sessão automaticamente após o cadastro.

## Hooks de dados

Os quatro hooks desta seção utilizam `useEffect` para buscar dados ao montar o componente e quando seus parâmetros mudam.

Nenhum deles cancela a requisição anterior. Se os parâmetros mudarem rapidamente, uma resposta atrasada poderá sobrescrever os dados de uma requisição mais recente.

### `useUserRole(user_id)`

<texto>Arquivo: `src/hooks/useUserRole.ts`</texto>

| Aspecto | Comportamento |
|---|---|
| Responsabilidade | Buscar instituição e curso do usuário |
| Papel de acesso | Não busca o papel de acesso |
| Retorno | `{ userRoleData, isLoading, error }` |
| Sem `user_id` | Define os dados como `null` e não faz requisição |
| Erro | `error` recebe um `Error`; o valor inicial é `false` |
| Nova busca | O erro anterior não é limpo |
| Utilização | `/` e `/aprendizado` |

As duas páginas utilizam o hook, mas ignoram a propriedade `error`.

### `useDataCourse(course_id)`

<texto>Arquivo: `src/hooks/useDataCourse.ts`</texto>

| Aspecto | Comportamento |
|---|---|
| Responsabilidade | Buscar fases e etapas |
| Retorno | `{ dataCourse, dataCourseError, dataCourseIsloading }` |
| Sem `course_id` | Retorna `[]` sem fazer requisição |
| Transformação | Extrai `response.dataCourse` |
| Erro | Armazena a mensagem em texto e limpa o erro a cada busca |
| Utilização | `/aprendizado` |

A ausência de `course_id` resulta em uma lista vazia, o que torna essa situação indistinguível de um curso sem fases.

O nome `dataCourseIsloading` é mantido conforme a grafia existente na implementação.

### `useGetContent(step_id)`

<texto>Arquivo: `src/hooks/useGetContent.ts`</texto>

| Aspecto | Comportamento |
|---|---|
| Responsabilidade | Buscar o conteúdo de uma etapa |
| Retorno | `{ stepContentData, stepContentLoading, stepContentError }` |
| Organização | `stepContentData.organizerContent`, agrupado por aba |
| Sem `step_id` | Define o erro `"ID do step vazio."` |
| Troca de etapa | Mantém o conteúdo e o erro anteriores até receber novos dados |
| Após sucesso | O erro anterior não é limpo |
| Utilização | `/licao` |

A página `/licao` ignora o erro desse hook. Isso dificulta distinguir uma falha de carregamento de uma etapa sem conteúdo.

### `useStepProgress(step_id, user_id)`

<texto>Arquivo: `src/hooks/useStepProgress.ts`</texto>

| Aspecto | Comportamento |
|---|---|
| Responsabilidade | Consultar e registrar a conclusão de uma etapa |
| Retorno | `{ stepProgressData, stepProgressLoading, stepProgressError, loadStepProgress, newStepProgress }` |
| Efeito ao montar | Consulta o progresso mesmo quando somente `newStepProgress` é utilizado |
| `newStepProgress()` | Registra a conclusão, atualiza `stepProgressData` e relança o erro em caso de falha |
| Formato | `{ stepProgress: registro ou null }` |
| Utilização | `/licao` |

Para verificar se a etapa foi concluída, considere `stepProgressData?.stepProgress`.

Quando o registro é `null`, não existe um registro de conclusão retornado para aquela consulta.

### `useInteractions()`

<texto>Arquivo: `src/hooks/useInteractions.ts`</texto>

Expõe o método:

`newInteraction(step_id, user_id, action)`

O hook não é utilizado atualmente.

Antes de adotá-lo, é necessário corrigir o tipo de `action` e alinhar seu contrato ao backend. Consulte [Divergências entre frontend e backend](api-integration.md#5-divergências-entre-frontend-e-backend).

## Ciclo de carregamento dos dados

O fluxo abaixo representa o comportamento geral dos hooks baseados em `useEffect`. As requisições são iniciadas quando o componente monta ou quando os parâmetros relevantes mudam.

```mermaid
flowchart TD
    A["Componente monta"] --> B["Hook recebe parâmetros"]
    B --> C{"Parâmetros necessários existem?"}
    C -->|Não| D["Aplica comportamento sem requisição"]
    C -->|Sim| E["Executa requisição à API"]
    E --> F{"Resposta recebida"}
    F -->|Sucesso| G["Atualiza estado local"]
    F -->|Falha| H["Atualiza estado de erro"]
    G --> I["Interface renderiza novamente"]
    H --> I

    J["Parâmetros mudam"] --> E
    J -.-> K["Requisição anterior não é cancelada"]
    K -.-> L["Resposta atrasada pode sobrescrever dados"]
```

**Limitação transversal:** não há cancelamento das requisições anteriores nesses quatro hooks. O resultado pode ser inconsistente quando o usuário muda de etapa, curso ou outro parâmetro antes da resposta anterior chegar.

O `LessonImage` constitui uma referência de implementação para efeitos assíncronos: ignora respostas recebidas depois que o componente é desmontado.

## Onde a interface pode divergir dos dados

| Situação | Causa identificada | Referência |
|---|---|---|
| Nome desatualizado | A sessão é uma cópia criada no login | Estado de autenticação |
| Progresso que não aparece | Nenhuma tela utiliza o progresso real | `useStepProgress()` |
| Lição tratada como concluída após erro | A página navega mesmo quando a API recusa a conclusão | Fluxo de conclusão |
| Resposta ou imagem reiniciada | Componentes locais são recriados a cada renderização | `LessonImage` e `CheckQuestion` |
| Texto aparece em outra aba | Os itens utilizam o índice como chave | Conteúdo `writing` em `/licao` |
| Outra aba continua conectada após logout | Não há sincronização da sessão entre abas | Estado de autenticação |

Esses comportamentos devem ser considerados ao investigar inconsistências visuais, perda de dados temporários e diferenças entre o estado exibido e o estado persistido no backend.

## Pontos de atenção para manutenção

Os principais pontos que merecem atenção ao evoluir essa arquitetura são:

- **Sincronização da sessão:** alinhar a persistência no `localStorage` ao estado do `AuthContext`.
- **Requisições concorrentes:** impedir que respostas antigas sobrescrevam dados mais recentes.
- **Estados de erro:** limpar erros anteriores quando uma nova busca for iniciada ou concluída com sucesso, conforme o comportamento desejado.
- **Carregamento e navegação:** evitar tratar uma falha de persistência como conclusão bem-sucedida de uma lição.
- **Cache de dados:** avaliar se o React Query deve ser utilizado também para os dados de curso, conteúdo e progresso, reduzindo requisições repetidas.
- **Sincronização entre abas:** definir o comportamento esperado da sessão após logout em outra aba.
- **Estado de formulários:** avaliar a persistência das respostas de atividades quando componentes são recriados.

Esses pontos são oportunidades de evolução, não afirmações de que a implementação já foi alterada.

## Documentação relacionada

- [Arquitetura](architecture.md)
- [Páginas e rotas](routes-and-pages.md)
- [Autenticação e navegação](authentication-and-navigation.md)
- [Aprendizado e perfil](learning-and-profile-flows.md)
- [Integração com a API](api-integration.md)

---

<sub>**Escopo:** documentação do comportamento descrito para os hooks e estados do frontend. A correspondência com a implementação atual deve ser confirmada no código antes de tratar este documento como uma auditoria técnica verificada.</sub>
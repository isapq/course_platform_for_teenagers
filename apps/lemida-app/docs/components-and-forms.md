# Componentes e formulários

Este documento descreve os componentes compartilhados do Lemida, a organização do tema visual, as estratégias de responsividade e o comportamento atual dos formulários de autenticação.

O objetivo é facilitar a manutenção da interface, explicitar os contratos dos componentes e registrar limitações relevantes para futuras evoluções.

## Visão geral da interface

A interface utiliza React e Material UI para compor os elementos visuais, com estado local para controlar interações e um provider global para mensagens modais.

```mermaid
flowchart TD
    A["Interface do Lemida"] --> B["Componentes compartilhados"]
    A --> C["Componentes de aprendizagem"]
    A --> D["Tema e responsividade"]
    A --> E["Formulários"]

    B --> B1["ModalProvider / useModal"]
    B --> B2["Loading"]
    B --> B3["Sidebar"]

    C --> C1["LearningPhaseCard"]
    C --> C2["StepTrail"]
    C --> C3["LessonImage / CheckQuestion"]

    D --> D1["Paleta e tipografia"]
    D --> D2["Componentes MUI"]
    D --> D3["Breakpoints"]

    E --> E1["Login"]
    E --> E2["Cadastro"]
    E --> E3["Solicitação e validação de código"]

    style B fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C fill:#dcfce7,stroke:#16a34a,color:#14532d
    style D fill:#fef3c7,stroke:#d97706,color:#78350f
    style E fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

## Componentes compartilhados

### `ModalProvider` e `useModal()`

<text>Arquivo: `src/app/components/modal.tsx`</text>

O `ModalProvider` disponibiliza um modal global para mensagens da aplicação. O hook `useModal()` expõe os métodos para abrir e fechar esse modal.

```tsx
const { openModal, closeModal } = useModal();

openModal("Alterações salvas.", "success");
```

| Característica | Comportamento |
|---|---|
| Tipos de mensagem | `success`, `error` e `info` |
| Tipo padrão | `info` |
| Mensagens simultâneas | Uma por vez; a nova substitui a anterior |
| Fechamento | Tecla `Esc` ou clique fora do modal |
| Botão de fechar | Não possui |
| Persistência na navegação | Continua aberto porque o provider fica no layout raiz |
| Uso fora do provider | `useModal()` lança erro |
| Largura | Fixa em `400px` |

O provider centraliza a apresentação das mensagens, evitando que cada página precise implementar seu próprio modal de feedback.

**Ponto de atenção:** a largura fixa pode causar cortes em telas estreitas.

### `Loading`

<text>Arquivo: `src/app/components/Loading.tsx`</text>

Indicador de carregamento que utiliza o mascote do projeto, alternando entre duas imagens a cada segundo.

- Não recebe props.
- Ocupa o espaço disponível no elemento pai.
- Para centralizá-lo na tela, envolva-o em um `Box` com `minHeight: "100vh"`, como nos layouts que já utilizam esse padrão.

Exemplo de centralização:

```tsx
<Box
  sx={{
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <Loading />
</Box>
```

### `Sidebar`

<text>Arquivo: `src/app/components/Sidebar.tsx`</text>

Menu de navegação das páginas privadas. Não recebe props: os itens são definidos na constante `menuItems`, que reúne ícone, texto e rota.

<box gap={3}>
  <row align="start" gap={3}>
    <box background="surface-secondary" radius="lg" padding={3} align="center" justify="center" size="48px">
      <icon name="monitor" size="xl" />
    </box>
    <box flex="1" gap={1}>
      **Desktop — a partir de `md`**

      A sidebar fica na lateral e expande quando o cursor passa sobre ela.
    </box>
  </row>
  <row align="start" gap={3}>
    <box background="surface-secondary" radius="lg" padding={3} align="center" justify="center" size="48px">
      <icon name="smartphone" size="xl" />
    </box>
    <box flex="1" gap={1}>
      **Telas menores que `md`**

      A navegação fica fixa no rodapé e exibe somente os ícones.
    </box>
  </row>
</box>

**Limitação:** a sidebar não indica visualmente qual página está ativa. A lista de rotas e os demais detalhes de navegação estão documentados em [Páginas e rotas](routes-and-pages.md).

### `LearningPhaseCard`

<text>Arquivo: `src/app/components/learningPhaseCard/LearningPhaseCard.tsx`</text>

Componente responsável por representar uma fase de aprendizagem e permitir a navegação para suas etapas.

| Prop | Tipo | Responsabilidade |
|---|---|---|
| `activity` | `{ id, title, phase, image, steps: { title, route }[] }` | Dados da fase e de suas etapas |
| `activityOpen` | `boolean` | Controla se a fase está aberta |
| `onToggle` | `() => void` | Callback acionado ao clicar no cabeçalho |

O componente é controlado: a página que o utiliza mantém o estado da fase aberta. A navegação para uma etapa é executada pelo próprio card.

Em telas abaixo de `md`, o título da fase não é exibido.

**Inconsistência de tipagem:** `activity.id` está tipado como `number`, mas a API envia um `string`. O contrato deve ser alinhado para evitar incompatibilidades entre o frontend e os dados recebidos.

### `StepTrail`

<text>Arquivo: `src/app/components/learningPhaseCard/StepTrail.tsx`</text>

Desenha uma linha tracejada entre os elementos filhos marcados com o atributo `data-trail-point`.

```tsx
<StepTrail>
  <div data-trail-point>1</div>
  <div data-trail-point>2</div>
</StepTrail>
```

O componente:

- Mede a posição dos pontos utilizando `useLayoutEffect`.
- Recalcula a linha quando os filhos mudam.
- Observa alterações no tamanho do contêiner com `ResizeObserver`.
- Não desenha a linha quando há menos de dois pontos.
- Depende de APIs disponíveis no navegador.

Por depender de medidas do layout e de APIs do navegador, seu comportamento deve ser considerado em cenários de renderização fora do browser.

### Componentes locais de `/licao`

`LessonImage` e `CheckQuestion` são componentes locais da página e não são exportados.

Para reutilizá-los em outras partes da aplicação, é necessário movê-los para arquivos próprios.

Essa extração também evita a recriação dos componentes e a perda de estado local.

## Tema e estilos

A configuração visual está concentrada em `src/theme`, utilizando o sistema de temas do Material UI.

| Arquivo | Responsabilidade |
|---|---|
| `palette.ts` | Paleta de cores, fundos e textos |
| `typpography.ts` | Tipografia Roboto e tamanhos dos títulos |
| `components.ts` | Padrões de `TextField`, `InputLabel`, `OutlinedInput` e `Button` |

### Paleta e tipografia

A paleta utiliza, entre outras cores:

| Token | Valor | Utilização descrita |
|---|---|---|
| `primary` | `#EBF0FF` | Cor clara, utilizada como fundo dos painéis |
| `secondary` | `#5CA3FF` | Cor secundária |
| `h1` | `30px` | Título de nível 1 |
| `h3` | `20px` | Título de nível 3 |

A tipografia utiliza Roboto.

Pontos importantes sobre a configuração:

- `primary.main` é uma cor clara, utilizada como fundo dos painéis.
- Os botões possuem uma regra própria em `MuiButton`, que os deixa azul-escuros. Essa aparência não decorre diretamente da cor primária.
- `success` e `error` não estão definidos na paleta e utilizam os padrões do Material UI.
- Muitas cores são declaradas diretamente nas páginas. Para novos componentes, prefira os tokens do tema.
- `globals.css` contém variáveis de modo escuro, mas o tema da aplicação é somente claro.

### Responsividade

O projeto utiliza os breakpoints padrão do Material UI. A principal mudança de layout ocorre em `md`, correspondente a `900px`.

Existem duas abordagens para adaptar a interface:

**1. Estilos responsivos com `sx`**

```tsx
<Box
  sx={{
    width: {
      xs: "90%",
      md: "600px",
    },
  }}
/>
```

Prefira essa abordagem quando a mudança for apenas visual.

**2. Renderização condicional com `useMediaQuery`**

```tsx
const isMd = useMediaQuery(theme.breakpoints.up("md"));
```

Utilize `useMediaQuery` quando for necessário alterar os elementos renderizados. Essa abordagem provoca uma nova renderização e o valor pode começar como `false`.

<box border radius="lg" padding={3} gap={2}>
  <row align="center" gap={2}>
    <icon name="smartphone" size="lg" />
    **Atenção a telas estreitas**
  </row>
  Em larguras inferiores a `400px`, parte do conteúdo pode ser cortada porque o cartão de login, o modal e a barra de progresso utilizam larguras fixas.
</box>

## Formulários

Os formulários estão concentrados em `src/app/login/page.tsx`.

O gerenciamento é feito com `useState` e validações manuais. Não são utilizados Yup, Zod, React Hook Form ou outro schema de validação.

Também não há um elemento HTML `<form>`: a tecla Enter não envia o formulário e os campos não apresentam erros individuais.

### Formulários disponíveis

| Formulário | Campos obrigatórios | Validação no frontend |
|---|---|---|
| Login | E-mail e senha | Verifica se os campos estão vazios |
| Cadastro | Primeiro nome, segundo nome, e-mail e senha | Verifica campos vazios |
| Solicitar código | E-mail | Verifica se o e-mail está vazio |
| Validar código | E-mail e código | Verifica campos vazios |

### Mensagens de validação

| Formulário | Mensagens |
|---|---|
| Login | `"Campo de E-MAIL está vazio"` ou `"Campo de SENHA está vazio"` |
| Cadastro | `Preencha o campo "<nome>"` ou `"Preencha os campos vazios"` |
| Solicitar código | `"Preencha o campo de e-mail."` |
| Validar código | `"Preencha o campo de e-mail."` ou `"Preencha o campo de código."` |

No cadastro, o campo denominado **segundo nome** é enviado como `last_name`, ou seja, representa o sobrenome.

### Fluxo de envio

```mermaid
flowchart TD
    A["Usuário preenche os campos"] --> B["Validação manual"]
    B --> C{"Campos obrigatórios preenchidos?"}
    C -->|Não| D["Exibe mensagem de validação"]
    C -->|Sim| E["Inicia envio"]
    E --> F["Loading substitui os campos"]
    F --> G["Chamada ao serviço"]
    G --> H{"Resultado"}
    H -->|Sucesso| I["Aplica fluxo de sucesso"]
    H -->|Erro| J["Aplica fluxo de falha"]
    J --> K["Mantém os valores, conforme o formulário"]

    style D fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    style I fill:#dcfce7,stroke:#16a34a,color:#14532d
    style J fill:#fef3c7,stroke:#d97706,color:#78350f
```

Durante o envio, o `Loading` substitui os campos, impedindo um novo envio pela mesma interface enquanto a operação está em andamento.

Os valores são mantidos após erros, exceto no formulário de solicitação de código, que limpa o e-mail.

Os resultados específicos de sucesso e falha estão descritos em [Autenticação e navegação](authentication-and-navigation.md).

### Validação no frontend e no backend

| Regra | Frontend | Backend |
|---|---|---|
| Campos do cadastro preenchidos | Sim | Não de forma explícita |
| Formato do e-mail | Não | Não |
| Tamanho ou força da senha | Não | Não |
| E-mail único | Não | Sim, mas encerra o processo em caso de duplicidade |
| Código válido, não utilizado e dentro do prazo | Não | Sim |

A verificação de e-mail duplicado pode encerrar o processo da API, porque o erro não é tratado.

As validações realizadas na interface não substituem as validações do servidor. Uma chamada direta à API pode ignorar completamente as verificações do frontend; por isso, regras importantes precisam ser aplicadas no backend.

O envio de avatar e as perguntas das lições são descritos em [Aprendizado e perfil](learning-and-profile-flows.md).

## Recomendações de manutenção

Os pontos abaixo são oportunidades de evolução, não funcionalidades já implementadas:

- **Contratos de componentes:** alinhar o tipo de `activity.id` ao formato enviado pela API.
- **Acessibilidade:** avaliar indicação da página ativa na sidebar e formas adicionais de fechar o modal.
- **Responsividade:** substituir larguras fixas por dimensões adaptáveis quando apropriado.
- **Formulários:** considerar validação por schema, feedback individual por campo e suporte ao envio com Enter.
- **Consistência visual:** priorizar tokens do tema em vez de repetir cores diretamente nas páginas.
- **Reutilização:** extrair componentes locais quando houver necessidade real de compartilhamento.
- **Validação no servidor:** garantir que regras essenciais sejam aplicadas mesmo quando a API é chamada diretamente.

## Documentação relacionada

- [Arquitetura](architecture.md)
- [Páginas e rotas](routes-and-pages.md)
- [Autenticação e navegação](authentication-and-navigation.md)
- [Aprendizado e perfil](learning-and-profile-flows.md)
- [Integração com a API](api-integration.md)

---

<sub>**Escopo:** documentação baseada nas informações fornecidas sobre os componentes, o tema e os formulários. A confirmação dos detalhes contra a implementação atual depende da revisão dos arquivos do repositório.</sub>
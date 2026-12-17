# Arquitetura do Lemida App

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,axios&theme=dark" alt="Next.js, React, TypeScript e Axios" />
</p>

<p align="center">
  **Arquitetura do frontend · Camadas, estado e integração com a API**
</p>

Este documento descreve a organização interna do `lemida-app`, suas camadas de responsabilidade, a composição dos providers, o modelo de renderização do Next.js e as convenções utilizadas no desenvolvimento.

> **Escopo:** a arquitetura descrita corresponde ao frontend. O backend `lemida-id` é consumido por meio de uma API HTTP, sem que a aplicação frontend implemente sua própria camada de endpoints.

## Índice

- [1. Visão geral](#1-visão-geral)
- [2. Responsabilidades das camadas](#2-responsabilidades-das-camadas)
- [3. Composição dos providers](#3-composição-dos-providers)
- [4. Server e Client Components](#4-server-e-client-components)
- [5. Convenções de desenvolvimento](#5-convenções-de-desenvolvimento)
- [6. Onde implementar](#6-onde-implementar)
  - [Nova página privada](#61-nova-página-privada)
  - [Nova integração com a API](#62-nova-integração-com-a-api)
  - [Novo componente reutilizável](#63-novo-componente-reutilizável)

---

## 1. Visão geral

O `lemida-app` utiliza Next.js com App Router. Praticamente toda a lógica da aplicação roda no navegador: não há Route Handlers, Server Actions, `middleware`/`proxy` nem busca de dados no servidor. O navegador chama diretamente a API `lemida-id`.

### Fluxo de comunicação

```mermaid
flowchart TD
    PAGE["Página<br/>src/app"]
    HOOK["Hook<br/>src/hooks"]
    SERVICE["Serviço<br/>src/services"]
    AXIOS["Instância Axios<br/>src/services/api.ts"]
    BACKEND["API HTTP<br/>lemida-id"]

    PAGE --> HOOK
    HOOK --> SERVICE
    SERVICE --> AXIOS
    AXIOS --> BACKEND

    BACKEND -. "Resposta HTTP" .-> AXIOS
    AXIOS -. "response.data" .-> SERVICE
    SERVICE -. "Dados ou erro" .-> HOOK
    HOOK -. "Estado atualizado" .-> PAGE

    classDef frontend fill:#172554,stroke:#60A5FA,color:#FFFFFF
    classDef integration fill:#312E81,stroke:#A5B4FC,color:#FFFFFF
    classDef backend fill:#14532D,stroke:#4ADE80,color:#FFFFFF

    class PAGE,HOOK frontend
    class SERVICE,AXIOS integration
    class BACKEND backend
```

<sub>Figura 1 — Fluxo predominante de dados entre a interface, a camada de serviços e o backend. As respostas retornam pelas mesmas camadas em sentido inverso.</sub>

A separação segue camadas definidas pelo tipo de arquivo, e não pela funcionalidade de negócio.

Existem duas exceções a esse fluxo:

- `LessonImage`, em `licao/page.tsx`, chama o serviço `generateStorageFileSignedUrl` diretamente, sem passar por um hook.
- `Home`, `aprendizado` e `licao` leem a sessão por meio de `getAuth()`, em vez de utilizar `useAuth()`.

Essas exceções fazem parte da implementação documentada e devem ser consideradas ao modificar os fluxos existentes.

## 2. Responsabilidades das camadas

A estrutura organiza a interface, o estado e a integração com a API em diretórios distintos.

| Diretório ou arquivo | Responsabilidade |
|---|---|
| `src/app` | Rotas e layouts. As páginas também contêm validação de formulários, ordenação de dados e navegação. |
| `src/app/components` | Componentes compartilhados. A pasta não contém `page.tsx` e, portanto, não gera uma rota. |
| `src/contexts` | `AuthContext`, com o usuário e o estado da sessão. |
| `src/hooks` | Adaptação dos serviços para os componentes. |
| `src/lib/auth-storage.ts` | Único ponto que acessa a chave `auth` do `localStorage`. |
| `src/providers` | React Query e tema do Material UI. |
| `src/services` | Definição de URL, método, parâmetros e extração de `response.data`. |
| `src/theme` | Paleta, tipografia e padrões de componentes. |
| `src/types` | Tipos compartilhados, incluindo `AuthData` e `action`. |

### Responsabilidades de domínio

As regras de domínio, como a restrição de que uma etapa só pode ser concluída uma vez, ficam no backend.

A correção das perguntas de verificação é uma exceção: acontece somente no navegador.

Essa distinção é importante porque a validação executada exclusivamente no frontend não constitui uma garantia de integridade imposta pelo servidor.

## 3. Composição dos providers

Os providers são montados em `src/app/layout.tsx`, de fora para dentro, na seguinte ordem:

```text
QueryProvider
└── ModalProvider
    └── AuthProvider
        └── AppProvider
            ├── ThemeProvider
            ├── CssBaseline
            └── Página
```

O `AppProvider` reúne o `ThemeProvider` e o `CssBaseline`. O `ModalProvider` fica acima dessa composição e, portanto, **fora do tema personalizado da Lemida**.

### Implicação visual

O modal global utiliza o tema padrão do Material UI, em vez das cores definidas para a Lemida.

<sub>Figura 2 — Hierarquia dos providers. O posicionamento do ModalProvider explica por que o modal global não herda o tema personalizado.</sub>

## 4. Server e Client Components

Embora a aplicação concentre sua lógica no navegador, o Next.js mantém distinções entre componentes de servidor e de cliente.

| Arquivo ou grupo | Tipo | Observação |
|---|---|---|
| `src/app/layout.tsx` | Server Component | Exporta `metadata` e carrega as fontes. |
| Providers, contexto, layout privado e todas as páginas | Client Components | Utilizam a diretiva `"use client"`. |
| `Loading.tsx`, `LearningPhaseCard.tsx` e `StepTrail.tsx` | Componentes sem diretiva explícita | Utilizam hooks de cliente e funcionam porque são importados por Client Components, conforme a implementação documentada. |

### Regras práticas

**1. Componentes que dependem do navegador**

Um arquivo que utiliza estado, efeitos, `localStorage` ou hooks de `next/navigation` precisa pertencer a uma árvore de cliente.

Ao criar um novo componente compartilhado que utiliza esses recursos, declare `"use client"`.

**2. Renderização no servidor**

Client Components também podem ser renderizados no servidor. Nesse contexto, `getAuth()` devolve `null`.

**3. Restauração da sessão nas páginas privadas**

As páginas privadas podem ler `getAuth()` durante a renderização porque o `AuthProvider` inicia com `isLoading = true`, e o layout privado só renderiza os filhos depois de restaurar a sessão no navegador.

Modificar essa condição pode causar divergência de hidratação.

> **Ponto de atenção:** ao alterar a inicialização da sessão ou as condições de renderização do layout privado, considere tanto a renderização inicial no servidor quanto a restauração de estado no navegador.

## 5. Convenções de desenvolvimento

As convenções abaixo refletem o estado documentado do projeto, incluindo inconsistências que devem ser consideradas durante a manutenção.

| Área | Convenção ou particularidade |
|---|---|
| Importações | Utilizam o alias `@/*`, que aponta para `src/*`. Ainda existem imports relativos. |
| Estilização | Utiliza `sx`. Objetos maiores ficam em um `styles.ts` ao lado da página ou do componente. |
| Contratos da API | Os campos permanecem em `snake_case`. Não há conversão para outro padrão. |
| Serviços | Cada serviço devolve `response.data`. |
| Tratamento de respostas | A verificação `if (!response)` repetida nos serviços não trata falhas HTTP, porque o Axios rejeita a Promise antes. |
| Formatação | A indentação varia entre 2 e 4 espaços. Não há Prettier configurado. |
| Nomes de arquivos | `getStetContent.ts` e `typpography.ts` possuem erros de grafia nos nomes. Os imports devem utilizar os nomes atuais. |

### Tratamento de erros HTTP

O comportamento do Axios merece atenção ao implementar novas integrações: uma resposta HTTP de erro normalmente faz a Promise ser rejeitada, em vez de produzir um valor de resposta falsy que permita tratar o problema por meio de `if (!response)`.

Por isso, novas integrações devem tratar as rejeições e os estados de erro no local apropriado, respeitando o padrão de hook adotado.

## 6. Onde implementar

### 6.1. Nova página privada

Crie a página no grupo de rotas privadas:

```text
src/app/(private)/notas/page.tsx
```

O App Router disponibilizará a URL `/notas`. A página herdará a proteção e o menu definidos pelo layout privado.

Exemplo de implementação:

```tsx
"use client";

import { Typography } from "@mui/material";
import { useAuth } from "@/hooks/useAuth";

export default function NotasPage() {
  const { user } = useAuth();

  return (
    <Typography variant="h1">
      Notas de {user?.first_name}
    </Typography>
  );
}
```

Adicione o item em `menuItems`, no arquivo `Sidebar.tsx`. O item `/notas` já está presente no menu.

Uma página pública deve ficar fora do grupo `(private)`.

### 6.2. Nova integração com a API

Para implementar uma nova integração, siga a separação de responsabilidades existente:

1. Crie a função em `src/services`, utilizando `api` de `./api`.
2. Crie um hook em `src/hooks`.
3. Consuma o hook na página, tratando carregamento, erro e lista vazia.

O projeto possui dois padrões de hook: `useEffect` com `useState` e React Query.

Para novas operações de leitura, prefira **React Query**, que já está configurado e ajuda a evitar requisições duplicadas e respostas fora de ordem.

#### Exemplo de hook com React Query

```ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { findDataCourse } from "@/services/dataCourse";

export function useCourseQuery(courseId: string | undefined) {
  return useQuery({
    queryKey: ["dataCourse", courseId],
    queryFn: () => findDataCourse(courseId!),
    enabled: Boolean(courseId),
  });
}
```

> **Exemplo ilustrativo:** `useCourseQuery` é uma sugestão de implementação e não existe no código documentado. O exemplo pressupõe que `findDataCourse` aceite um identificador de curso e que seu contrato seja compatível com o uso apresentado.

### 6.3. Novo componente reutilizável

Utilize `src/app/components` para componentes compartilhados.

Quando houver estilos ou subcomponentes próprios, crie uma pasta dedicada, seguindo o padrão de `learningPhaseCard/`.

Declare os componentes no nível do módulo, nunca dentro de outro componente. Um componente interno é recriado a cada renderização e perde seu estado local.


---

<p align="center">
  <sub>Lemida App · Arquitetura e organização interna do frontend</sub>
</p>

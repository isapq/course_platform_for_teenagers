# 🔎 Problemas conhecidos — Lemida ID

<p align="center">
  <img src="https://img.shields.io/badge/Documento-Auditoria%20t%C3%A9cnica-2563EB?style=for-the-badge" alt="Auditoria técnica" />
  <img src="https://img.shields.io/badge/Escopo-Backend%20%2B%20Frontend-7C3AED?style=for-the-badge" alt="Backend e frontend" />
  <img src="https://img.shields.io/badge/Status-Levantamento%20t%C3%A9cnico-64748B?style=for-the-badge" alt="Levantamento técnico" />
</p>

> [!IMPORTANT]
> Este documento reúne problemas, riscos e limitações identificados na análise do backend `lemida-id` e de sua integração com o frontend `lemida-app`.
>
> Os itens representam o estado observado durante a análise fornecida. A situação de cada problema deve ser confirmada antes de considerar uma correção concluída.

---

## 📑 Índice

- [Resumo de prioridades](#-resumo-de-prioridades)
- [Visão geral dos riscos](#-visão-geral-dos-riscos)
- [1. Autenticação e autorização](#1--autenticação-e-autorização)
- [2. Processamento de requisições](#2--processamento-de-requisições)
- [3. Compilação e ferramentas](#3--compilação-e-ferramentas)
- [4. Segurança e validação de dados](#4--segurança-e-validação-de-dados)
- [5. Consistência dos dados](#5--consistência-dos-dados)
- [6. Integrações e observabilidade](#6--integrações-e-observabilidade)
- [7. Operação e configuração](#7--operação-e-configuração)
- [8. Limitações funcionais identificadas](#8--limitações-funcionais-identificadas)
- [9. Ordem sugerida de correção](#9--ordem-sugerida-de-correção)
- [10. Critérios para encerrar um problema](#10--critérios-para-encerrar-um-problema)

---

## 🚦 Resumo de prioridades

| Prioridade | Problema | Impacto principal |
|:---:|---|---|
| 🔴 **Crítica** | Ausência de verificação de JWT e autorização identificada | Proteção insuficiente de recursos e operações |
| 🟠 **Alta** | Token armazenado no frontend, mas não enviado | Fluxo de autenticação incompleto |
| 🟠 **Alta** | Rejeições assíncronas potencialmente não tratadas | Falhas de requisição e possível encerramento do processo |
| 🟠 **Alta** | Erros de tipagem no build | Compilação não confiável para produção |
| 🟠 **Alta** | Códigos de recuperação em texto puro | Exposição de códigos válidos em caso de acesso indevido ao banco |
| 🟠 **Alta** | Upload sem restrições identificadas de tipo ou caminho | Risco de armazenamento de arquivos inadequados |
| 🟡 **Média** | CORS sem restrições explícitas | Política de origens permissiva |
| 🟡 **Média** | Ausência de rate limiting e auditoria | Menor proteção contra abuso e menor rastreabilidade |
| 🟡 **Média** | Operações sem transações | Possibilidade de estados parciais |
| 🟡 **Média** | Ausência de validação centralizada | Inconsistências e respostas inadequadas para entradas inválidas |

> [!NOTE]
> As prioridades são estimativas de triagem técnica, não resultados de testes de exploração. A gravidade efetiva depende dos endpoints expostos, do ambiente e dos controles adicionais existentes.

## 📊 Visão geral dos riscos

O diagrama abaixo organiza as principais áreas de atenção identificadas na análise. Ele representa uma classificação documental, não uma dependência técnica entre os componentes.

```mermaid
flowchart TB
    A["Lemida ID<br/>Problemas identificados"]

    A --> B["🔐 Autenticação e autorização"]
    A --> C["⚙️ Processamento e build"]
    A --> D["🛡️ Segurança e validação"]
    A --> E["🗄️ Consistência dos dados"]
    A --> F["📡 Integrações e observabilidade"]
    A --> G["🚀 Operação e configuração"]

    B --> B1["JWT e autorização"]
    B --> B2["Token no frontend"]

    C --> C1["Promises e erros"]
    C --> C2["Tipagem e ferramentas"]

    D --> D1["Recuperação de acesso"]
    D --> D2["Uploads e entradas"]
    D --> D3["CORS e rate limiting"]

    E --> E1["Transações"]
    E --> E2["Integridade referencial"]

    F --> F1["Logs e monitoramento"]
    F --> F2["E-mail e serviços externos"]

    G --> G1["Variáveis de ambiente"]
    G --> G2["Setup e operação"]

    classDef critical fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef high fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    classDef medium fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef neutral fill:#dbeafe,stroke:#2563eb,color:#1e3a8a

    class B,B1,B2 critical
    class D,D1,D2,D3 high
    class C,E,F,G medium
    class A neutral
```

---

## 1. 🔐 Autenticação e autorização

### 🔴 KI-AUTH-01 — Verificação de JWT não identificada

**Prioridade:** Crítica

**Evidência:** a análise do código não identificou middleware ou outro mecanismo de verificação do JWT nas requisições protegidas.

**Impacto:** não é possível considerar os recursos protegidos por autenticação apenas porque o servidor emite tokens no login. Operações que dependem de identidade precisam verificar a validade do token e estabelecer a identidade do usuário.

**Recomendação:**

- Implementar middleware de autenticação.
- Verificar assinatura, validade e claims necessários.
- Estabelecer a identidade autenticada no contexto da requisição.
- Aplicar o middleware nas rotas que exigem sessão.
- Testar tokens ausentes, inválidos, expirados e adulterados.

**Status:** ⏳ Pendente de confirmação e correção.

### 🔴 KI-AUTH-02 — Autorização baseada em IDs fornecidos pelo cliente

**Prioridade:** Crítica

**Evidência:** a implementação analisada identifica usuários e executa operações utilizando IDs enviados pelo cliente, sem autorização identificada.

**Impacto:** um cliente pode tentar acessar ou modificar dados associados a outro usuário se os endpoints não verificarem a propriedade dos recursos e as permissões necessárias.

**Recomendação:**

- Derivar a identidade do usuário autenticado a partir do token validado.
- Verificar a propriedade dos recursos em cada operação relevante.
- Implementar autorização por perfil e por recurso.
- Não confiar em IDs enviados pelo cliente como prova de permissão.
- Criar testes de acesso indevido entre usuários.

**Status:** ⏳ Pendente de confirmação e correção.

### 🟠 KI-AUTH-03 — Token não enviado pelo frontend

**Prioridade:** Alta

**Evidência:** o `lemida-app` armazena o JWT no `localStorage`, mas não o envia nas requisições, conforme a análise fornecida.

**Impacto:** a sessão mantida no navegador não é propagada automaticamente para o backend. Isso impede que a API identifique o usuário por meio desse token.

**Recomendação:**

- Definir um mecanismo consistente de envio e validação do token.
- Centralizar a configuração de autenticação do cliente HTTP.
- Tratar respostas `401` e `403` no frontend.
- Testar o fluxo completo entre login, consulta de dados e expiração da sessão.

A correção precisa ser coordenada entre `lemida-app` e `lemida-id`.

**Status:** ⏳ Pendente de confirmação e correção.

---

## 2. ⚙️ Processamento de requisições

### 🟠 KI-02 — Rejeições assíncronas potencialmente não tratadas

**Prioridade:** Alta

**Evidência:** os controllers são associados a funções que não devolvem a Promise da operação assíncrona, com exceção do padrão utilizado nas rotas de `/storage`, que empregam `.bind()`.

**Impacto:** o Express pode não receber as rejeições assíncronas pelo fluxo esperado. Isso pode gerar erros não tratados, respostas incompletas ou encerramento do processo.

**Recomendação:**

- Garantir que os handlers assíncronos devolvam suas Promises.
- Padronizar a associação entre rotas e controllers.
- Implementar tratamento centralizado de erros.
- Testar falhas de banco, integrações externas e exceções inesperadas.

**Status:** 🔍 Identificado na análise; confirmar o comportamento em execução.

### 🟡 KI-HTTP-01 — Tratamento de erros inconsistente

**Prioridade:** Média

**Evidência:** o tratamento de erros é repetido nos controllers, sem classes próprias de erro ou handler global. Os métodos `register` e `changePassword` não possuem `try/catch`, conforme a análise.

**Impacto:** respostas HTTP podem variar conforme o controller, e falhas inesperadas podem não seguir o formato de resposta adotado pela API.

**Recomendação:**

- Definir um formato consistente de erro.
- Implementar middleware global de tratamento.
- Separar erros esperados de falhas inesperadas.
- Evitar expor detalhes internos ao cliente.
- Adicionar testes para códigos HTTP e formatos de resposta.

---

## 3. 🧰 Compilação e ferramentas

### 🟠 KI-03 — Build com erros de tipagem

**Prioridade:** Alta

**Evidência:** o comando `tsc` apresenta falhas de tipagem no estado analisado, embora ainda emita arquivos de saída.

**Impacto:** a compilação não pode ser considerada validada. Arquivos gerados apesar dos erros não devem ser tratados como evidência de um build saudável.

**Recomendação:**

- Executar o build em ambiente controlado.
- Registrar todas as mensagens de erro.
- Corrigir os problemas de tipagem.
- Garantir que o processo de build falhe quando houver erros.
- Validar o resultado antes da execução em produção.

**Status:** erro de build relatado na análise; os diagnósticos individuais precisam ser recuperados do terminal.

### 🟡 KI-TOOL-01 — Configuração incompatível do Prisma

**Prioridade:** Média

**Evidência:** `prisma.config.ts` importa `prisma/config`, que não existe no Prisma 4.15.0 utilizado pelo projeto.

**Impacto:** a CLI ignora essa configuração e utiliza o caminho padrão do schema. Isso pode causar confusão sobre quais configurações realmente estão sendo aplicadas.

**Recomendação:**

- Confirmar se o arquivo é necessário.
- Ajustar a configuração à versão instalada ou planejar uma atualização controlada.
- Validar a geração do Prisma Client e a execução das migrations.

### 🟡 KI-TOOL-02 — Incompatibilidade de versão do Node.js

**Prioridade:** Média

**Evidência:** a dependência `@supabase/supabase-js` 2.119.1 declara exigência de Node.js 22 ou superior, enquanto o ambiente com Node 18 apresenta aviso de versão obsoleta.

**Impacto:** o projeto pode funcionar parcialmente em uma versão incompatível, sem garantia de suporte ou comportamento consistente.

**Recomendação:**

- Padronizar o ambiente de desenvolvimento e produção.
- Utilizar uma versão de Node.js compatível com as dependências.
- Documentar a versão mínima no projeto.
- Avaliar a inclusão de `engines` e `.nvmrc` ou mecanismo equivalente.

---

## 4. 🛡️ Segurança e validação de dados

### 🟠 KI-SEC-01 — Códigos de recuperação armazenados em texto puro

**Prioridade:** Alta

**Evidência:** os códigos de recuperação são armazenados sem hash, possuem seis caracteres hexadecimais e validade de 15 minutos.

**Impacto:** alguém com acesso indevido ao banco pode obter códigos ainda válidos. O espaço de busca relativamente pequeno também torna importante limitar tentativas de validação.

**Recomendação:**

- Armazenar somente um hash do código.
- Aplicar limitação de tentativas.
- Invalidar o código após o uso.
- Garantir validação de expiração no servidor.
- Avaliar a limpeza dos códigos expirados ou utilizados.

### 🟡 KI-SEC-02 — Validação de entrada sem padrão centralizado

**Prioridade:** Média

**Evidência:** a validação é pontual em services e controllers. Os DTOs fornecem tipos TypeScript, mas não realizam validação em runtime.

**Impacto:** entradas inválidas podem alcançar operações internas e provocar erros inconsistentes.

**Recomendação:**

- Adotar schemas de validação em runtime.
- Validar parâmetros, query strings, headers e corpos das requisições.
- Padronizar as respostas de validação.
- Testar dados ausentes, tipos incorretos, limites e formatos inválidos.

### 🟡 KI-SEC-03 — Política de CORS permissiva

**Prioridade:** Média

**Evidência:** a aplicação utiliza `cors()` sem opções explícitas de restrição de origem.

**Impacto:** a política de origens fica mais permissiva do que o necessário para uma aplicação com frontend conhecido.

**Recomendação:**

- Definir as origens autorizadas por ambiente.
- Revisar métodos e headers permitidos.
- Avaliar separadamente o uso de cookies e credenciais, caso sejam introduzidos.

CORS não substitui autenticação ou autorização no servidor.

### 🟠 KI-SEC-04 — Upload sem validação identificada de tipo e caminho

**Prioridade:** Alta

**Evidência:** o upload com Multer utiliza memória e possui limite de 5 MiB, mas não há restrições identificadas de tipo de arquivo ou caminho.

**Impacto:** arquivos inadequados podem ser aceitos e armazenados, consumindo recursos ou gerando riscos conforme a utilização posterior.

**Recomendação:**

- Validar tipo e conteúdo do arquivo.
- Restringir extensões e formatos permitidos.
- Controlar os caminhos de armazenamento no servidor.
- Aplicar limites de tamanho e quantidade.
- Testar arquivos inválidos e nomes manipulados.

### 🟡 KI-SEC-05 — Ausência de rate limiting e auditoria

**Prioridade:** Média

**Evidência:** não foram identificados mecanismos de rate limiting, Helmet ou logs de auditoria.

**Impacto:** menor proteção contra tentativas repetidas e menor capacidade de investigar incidentes.

**Recomendação:**

- Aplicar rate limiting, especialmente em autenticação e recuperação de senha.
- Adotar headers de segurança adequados.
- Registrar eventos relevantes sem armazenar tokens, senhas ou códigos secretos.
- Avaliar alertas e monitoramento para falhas recorrentes.

---

## 5. 🗄️ Consistência dos dados

### 🟡 KI-DATA-01 — Operações compostas sem transações

**Prioridade:** Média

**Evidência:** as sequências de criação e envio de códigos, consumo de códigos e criação de progresso não utilizam transações explícitas.

**Impacto:** falhas intermediárias podem deixar registros em estado parcial ou permitir inconsistências.

**Recomendação:**

- Avaliar transações Prisma para operações que envolvem múltiplas gravações no banco.
- Separar falhas de banco das falhas de serviços externos.
- Definir estratégias de compensação quando uma operação externa não puder participar da transação.
- Testar falhas em cada etapa do fluxo.

O envio de e-mails não participa diretamente de uma transação PostgreSQL; sua consistência precisa ser tratada separadamente.

### 🟡 KI-DATA-02 — Integridade referencial incompleta

**Prioridade:** Média

**Evidência:** `StepProgress.user_id`, `Interaction.user_id` e `Steps.course_id` são campos sem chave estrangeira, e existem caminhos redundantes para associar etapas aos cursos.

**Impacto:** podem ocorrer referências inexistentes, registros órfãos e divergências entre associações.

**Recomendação:**

- Avaliar a necessidade de chaves estrangeiras.
- Definir regras explícitas de exclusão.
- Revisar a redundância entre `Steps.course_id` e `course_item_id`.
- Planejar eventuais alterações de schema com verificação e backup dos dados existentes.

### 🟢 KI-DATA-03 — Códigos expirados ou usados não são limpos automaticamente

**Prioridade:** Baixa a média

**Evidência:** não existem jobs, tarefas agendadas ou processos de background identificados para remover códigos expirados ou utilizados.

**Impacto:** crescimento de registros sem utilidade e aumento da necessidade de limpeza operacional.

**Recomendação:**

- Avaliar uma rotina periódica de limpeza.
- Definir critérios de retenção.
- Garantir que a limpeza não remova códigos ainda válidos.

---

## 6. 📡 Integrações e observabilidade

### 🟡 KI-OBS-01 — Ausência de logs e monitoramento abrangentes

**Prioridade:** Média

**Evidência:** os logs identificados se limitam à inicialização e a erros de storage. Não foram encontrados logs gerais de requisições, métricas, tracing ou health check.

**Impacto:** falhas em rotas que não sejam de storage podem ser difíceis de investigar e correlacionar.

**Recomendação:**

- Adotar logging estruturado.
- Incluir identificadores de correlação.
- Registrar duração e resultado das requisições.
- Implementar um health check apropriado.
- Avaliar métricas e tracing.
- Não registrar credenciais ou dados sensíveis.

### 🟡 KI-INT-01 — Falha no envio de e-mail após persistência do código

**Prioridade:** Média

**Evidência:** o código de recuperação é gravado antes do envio do e-mail pela Brevo.

**Impacto:** se o envio falhar, o banco pode conter um código que o usuário não recebeu.

**Recomendação:**

- Definir como a operação deve se comportar quando o e-mail falhar.
- Avaliar expiração, invalidação e reenvio seguro.
- Considerar uma estratégia de fila ou processamento confiável se a necessidade justificar.

### 🟢 KI-INT-02 — Ausência de retentativas e timeouts próprios

**Prioridade:** Baixa a média

**Evidência:** não foram identificadas retentativas ou timeouts próprios para as integrações externas analisadas.

**Impacto:** falhas ou lentidão de serviços externos podem prolongar requisições ou resultar em erros para o cliente.

**Recomendação:**

- Definir timeouts adequados.
- Avaliar retentativas com limite e backoff para operações seguras.
- Evitar repetir operações que possam produzir efeitos duplicados.
- Monitorar a disponibilidade das integrações.

---

## 7. 🚀 Operação e configuração

### 🟡 KI-OPS-01 — Porta pode ser selecionada aleatoriamente

**Prioridade:** Média

**Evidência:** quando `PORT` está ausente, o servidor pode iniciar em uma porta aleatória, enquanto o log exibe `undefined`.

**Impacto:** o processo pode iniciar sem estar acessível na porta esperada, dificultando a depuração e a integração com o frontend.

**Recomendação:**

- Validar as variáveis obrigatórias na inicialização.
- Definir um valor padrão explícito somente se isso fizer parte da política do projeto.
- Registrar a porta efetivamente utilizada.
- Encerrar a inicialização com mensagem clara quando a configuração for inválida.

### 🟢 KI-OPS-02 — Ausência de `.env.example`

**Prioridade:** Baixa

**Evidência:** não foi identificado um `.env.example`.

**Impacto:** novos desenvolvedores precisam descobrir manualmente as variáveis necessárias.

**Recomendação:**

- Criar um arquivo de exemplo com placeholders.
- Documentar finalidade e obrigatoriedade das variáveis.
- Nunca incluir valores reais de segredos.

---

## 8. 🧩 Limitações funcionais identificadas

Além dos problemas técnicos, a análise identificou limitações funcionais relevantes:

- Não existem rotas ou seeds para cadastrar instituições, vínculos, cursos, matrículas, fases, etapas e conteúdos.
- A API não disponibiliza rotas de exclusão de registros do banco.
- Não existem jobs para limpeza de códigos expirados ou usados.
- Há código de services e repositories que não é utilizado pelas rotas identificadas.
- Não existem testes automatizados identificados no pacote.

> [!NOTE]
> Esses itens não são necessariamente bugs: podem representar decisões de escopo ou funcionalidades ainda não implementadas. Devem ser avaliados conforme os requisitos do produto.

---

## 9. 🗺️ Ordem sugerida de correção

O fluxo abaixo representa uma sequência sugerida de trabalho, não uma dependência obrigatória entre todas as tarefas.

```mermaid
flowchart TD
    A["1. Autenticação e autorização"] --> B["2. Integração do token"]
    B --> C["3. Tratamento de erros assíncronos"]
    C --> D["4. Build e tipagem"]
    D --> E["5. Recuperação de acesso e uploads"]
    E --> F["6. Validação e rate limiting"]
    F --> G["7. Transações e integridade"]
    G --> H["8. Logs e configuração"]
    H --> I["9. Limpeza, setup e testes"]

    classDef first fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef next fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef last fill:#dcfce7,stroke:#16a34a,color:#14532d

    class A,B first
    class C,D,E,F,G,H next
    class I last
```

1. Implementar e validar autenticação e autorização no backend.
2. Corrigir o envio do token e validar o fluxo completo com o frontend.
3. Corrigir rejeições assíncronas e padronizar o tratamento de erros.
4. Corrigir os erros de tipagem e estabelecer um build confiável.
5. Reforçar a segurança da recuperação de acesso e dos uploads.
6. Introduzir validação de entrada e rate limiting.
7. Revisar transações e integridade referencial.
8. Melhorar logs, monitoramento e configuração de ambiente.
9. Avaliar limpeza de códigos, documentação de setup e cobertura de testes.

A ordem é uma sugestão de triagem e deve ser ajustada conforme a exposição real do serviço e os requisitos de implantação.

---

## 10. ✅ Critérios para encerrar um problema

Um item só deve ser marcado como resolvido quando houver evidência verificável, como:

- [ ] Código corrigido e revisado.
- [ ] Testes relevantes executados com sucesso.
- [ ] Build validado quando aplicável.
- [ ] Fluxo integrado com o frontend testado.
- [ ] Documentação atualizada.
- [ ] Ausência de regressões conhecidas.

> [!WARNING]
> Não considere um problema resolvido apenas porque a aplicação iniciou sem erros.

---

<p align="center">
  <sub>Documento baseado na análise estática e nas observações fornecidas sobre o estado atual do projeto.</sub><br />
  <sub>Os itens devem ser reavaliados após mudanças no código ou na infraestrutura.</sub>
</p>

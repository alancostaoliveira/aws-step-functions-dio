# 🚀 AWS Step Functions — Laboratório DIO

Repositório criado para documentar os aprendizados do laboratório de **AWS Step Functions** da [DIO (Digital Innovation One)](https://www.dio.me/).

## 📌 Sobre o desafio

Este projeto consolida conhecimentos sobre **workflows automatizados** com AWS Step Functions, desde os conceitos básicos até a integração com outros serviços da AWS.

## 🎯 Objetivos de aprendizagem

- Aplicar conceitos de Step Functions em exemplos práticos.
- Documentar processos técnicos de forma clara e estruturada.
- Utilizar o GitHub para compartilhar documentação e exemplos.

## 📚 O que são AWS Step Functions?

**AWS Step Functions** é um serviço de orquestração que coordena serviços da AWS em workflows definidos como máquinas de estado. As definições usam a **Amazon States Language (ASL)**, um formato JSON legível por máquina.

### Principais benefícios

| Benefício | Descrição |
|-----------|-----------|
| **Orquestração visual** | Workflows representados como máquinas de estado, fáceis de entender e manter. |
| **Tolerância a falhas** | Suporte a novas tentativas, tratamento de erros e timeouts configuráveis. |
| **Integração com a AWS** | Integração com serviços como Lambda, SQS, SNS, DynamoDB e ECS. |
| **Sem servidores para gerenciar** | A AWS gerencia a infraestrutura do serviço. |
| **Observabilidade** | Histórico de execuções e integração com o CloudWatch. |

## 🧠 Conceitos fundamentais

### State machine (máquina de estado)

É a definição do workflow em ASL. Ela contém um estado inicial e os estados que compõem o fluxo.

### States (estados)

Cada estado representa uma etapa do workflow. Tipos comuns:

- **Task** — executa um trabalho, como invocar uma função Lambda.
- **Choice** — escolhe o próximo estado com base em condições.
- **Wait** — pausa a execução por um período ou até um instante.
- **Parallel** — executa branches em paralelo.
- **Map** — processa os itens de uma coleção.
- **Pass** — passa ou transforma dados sem chamar um serviço.
- **Succeed / Fail** — encerra a execução com sucesso ou falha.

### Transições

`Next` direciona a execução para outro estado, enquanto `End: true` encerra o fluxo com sucesso. `Retry` e `Catch` permitem, respectivamente, repetir uma tarefa e direcionar erros para outro estado.

### Tipos de workflow

| Tipo | Caso de uso | Duração máxima |
|------|-------------|----------------|
| **Standard** | Workflows duradouros que precisam de histórico de execução detalhado. | Até 1 ano |
| **Express** | Workflows de alto volume e curta duração. | Até 5 minutos |

## 🛠️ Exemplos práticos

Os arquivos ASL completos estão em [`exemplos/`](./exemplos/).

### Hello World

Uma máquina de estado mínima, com um estado `Pass` que retorna uma mensagem:

[`exemplos/hello-world/state-machine.json`](./exemplos/hello-world/state-machine.json)

### Processamento de pedido

Valida um pedido com Lambda e usa um estado `Choice` para encaminhar pedidos válidos ou inválidos. Substitua `REGION` e `ACCOUNT` pelos valores da sua conta e configure as funções Lambda indicadas no arquivo:

[`exemplos/processamento-pedido/state-machine.json`](./exemplos/processamento-pedido/state-machine.json)

### Integração com Lambda

Invoca uma função Lambda usando a integração otimizada do Step Functions. Atualize o ARN de exemplo e o nome da função antes de implantar:

- [Definição da máquina de estado](./exemplos/lambda-integration/state-machine.json)
- [Código da função Lambda](./exemplos/lambda-integration/lambda-function.js)

## 🔗 Integração com outros serviços AWS

Além de invocar Lambda, uma tarefa pode chamar diretamente a integração do AWS SDK para DynamoDB. O exemplo abaixo grava o ID do pedido recebido na entrada e define seu status:

```json
{
  "StartAt": "RegistrarPedido",
  "States": {
    "RegistrarPedido": {
      "Type": "Task",
      "Resource": "arn:aws:states:::dynamodb:putItem",
      "Parameters": {
        "TableName": "Pedidos",
        "Item": {
          "id": { "S.$": "$.pedidoId" },
          "status": { "S": "PROCESSANDO" }
        }
      },
      "End": true
    }
  }
}
```

Para executar essa tarefa, crie a tabela e conceda à role da máquina de estado permissão para gravar nela. Outros serviços integráveis incluem SQS, SNS, ECS, Batch, Glue, SageMaker, EventBridge e API Gateway.

## ✅ Boas práticas

- Use `Retry` e `Catch` para tornar workflows resilientes a falhas.
- Escolha Standard ou Express de acordo com o padrão de execução necessário.
- Habilite logging no CloudWatch conforme os requisitos de observabilidade.
- Use `Map` para processar coleções e avalie `Parallel` para tarefas independentes.
- Valide e controle o fluxo de dados com `InputPath`, `OutputPath` e `ResultPath`.
- Dê nomes descritivos aos estados, como `ValidarPedido` em vez de `Step1`.
- Use versões e aliases de state machines para gerenciar implantações.
- Conceda à role de execução apenas as permissões IAM necessárias.

## 📸 Capturas de tela

Adicione nesta pasta as capturas dos workflows criados durante o laboratório: [`imagens/`](./imagens/).

## 📖 Recursos

- [Documentação oficial do AWS Step Functions](https://docs.aws.amazon.com/step-functions/)
- [Amazon States Language (ASL)](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html)
- [Boas práticas do AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/best-practices.html)
- [DIO — Digital Innovation One](https://www.dio.me/)

## 👨‍💻 Autor

**Alan Costa de Oliveira**

- [LinkedIn](https://www.linkedin.com/in/alancostadeoliveira/)
- [GitHub](https://github.com/alancostaoliveira)

---

> 💡 *A automação de workflows com Step Functions transforma processos complexos em máquinas de estado compreensíveis, reduzindo erros e aumentando a resiliência de sistemas distribuídos.*

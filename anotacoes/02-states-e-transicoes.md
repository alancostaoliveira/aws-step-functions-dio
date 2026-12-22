# 02 — Estados e transições

## Tipos de estado

- **Task** executa trabalho, como chamar uma função Lambda ou uma API de serviço AWS.
- **Choice** avalia regras e escolhe a transição.
- **Wait** suspende a execução por um intervalo ou até uma data.
- **Parallel** executa um conjunto de branches.
- **Map** aplica uma sequência de estados aos itens de uma coleção.
- **Pass** encaminha ou transforma dados sem executar uma integração.
- **Succeed** e **Fail** encerram a execução explicitamente.

## Como o fluxo avança

`StartAt` nomeia o estado inicial. Um estado não terminal normalmente usa `Next` para indicar o destino; `End: true` marca o fim bem-sucedido de um estado. `Choice` usa `Choices` e `Default` para cobrir as alternativas de decisão.

## Tratamento de erros

- `Retry` define quais erros podem ser repetidos e parâmetros como o intervalo e o número de tentativas.
- `Catch` captura erros selecionados e encaminha a execução para um estado alternativo.
- Estados `Fail` permitem encerrar com um nome de erro e uma causa.

## Dados entre estados

Em integrações compatíveis, `InputPath`, `Parameters`, `ResultSelector`, `ResultPath` e `OutputPath` permitem selecionar a entrada, montar os parâmetros da tarefa e combinar ou filtrar o resultado. Use-os deliberadamente para limitar os dados transferidos entre etapas.

## Exemplo do laboratório

O workflow [`../exemplos/processamento-pedido/state-machine.json`](../exemplos/processamento-pedido/state-machine.json) chama a validação, usa `Choice` para verificar `$.valido` e termina com sucesso ou com um estado `Fail`.

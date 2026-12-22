# 01 — Conceitos básicos

## O que é o AWS Step Functions?

O AWS Step Functions é um serviço de orquestração para coordenar workflows entre serviços da AWS. Um workflow é representado por uma **state machine** (máquina de estado), definida em JSON usando a Amazon States Language (ASL).

Uma execução começa no estado indicado por `StartAt`. Cada estado realiza uma etapa e, quando aplicável, indica o próximo estado. A execução termina quando alcança um estado terminal ou quando ocorre uma falha não tratada.

## Execuções e tipos de workflow

- **Standard**: indicado para workflows duradouros que precisam de histórico detalhado de execução. Pode durar até um ano.
- **Express**: indicado para workloads de alto volume e curta duração. Uma execução pode durar até cinco minutos.

A escolha também depende dos requisitos de padrão de execução, volume, observabilidade e custo. Consulte a documentação da AWS antes de selecionar o tipo para um workload.

## Exemplo mínimo

[`../exemplos/hello-world/state-machine.json`](../exemplos/hello-world/state-machine.json) usa um estado `Pass` para retornar uma mensagem e encerrar a execução. O arquivo pode ser usado como ponto de partida para explorar estados e transições.

## Vocabulário

- **Estado**: uma etapa individual do workflow.
- **Execução**: uma instância do workflow processando uma entrada.
- **Entrada e saída**: dados JSON passados entre estados.
- **Role de execução**: identidade IAM usada pela máquina para acessar serviços integrados.

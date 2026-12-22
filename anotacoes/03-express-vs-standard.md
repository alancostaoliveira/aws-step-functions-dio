# 03 — Express vs. Standard

O AWS Step Functions oferece dois tipos de workflow. A decisão deve partir dos requisitos de execução e operação, não apenas da duração.

| Característica | Standard | Express |
|----------------|----------|---------|
| Duração máxima de uma execução | Até 1 ano | Até 5 minutos |
| Padrão geral | Execuções duradouras com histórico detalhado | Alto volume e execuções curtas |
| Uso típico | Orquestrações de longa duração | Processamento de eventos de alta frequência |

As diferenças de semântica de execução, histórico, observabilidade e cobrança também influenciam a escolha. Confirme as características atuais na [documentação de tipos de workflow da AWS](https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html).

## Como escolher

- Use **Standard** quando o workflow puder durar mais tempo ou precisar de histórico de execução detalhado.
- Avalie **Express** para alto volume de execuções curtas e quando seu padrão de processamento for compatível com esse tipo.
- Considere como o workflow é iniciado, como falhas são tratadas e como os resultados serão observados.
- Verifique limites e preços atualizados na documentação oficial antes de implantar.

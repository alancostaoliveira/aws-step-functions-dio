# 04 — Integração com serviços AWS

As tarefas de uma state machine podem chamar serviços AWS diretamente ou invocar funções Lambda. A role de execução precisa ter as permissões IAM correspondentes; aplique o princípio do menor privilégio.

## Lambda

Para workflows novos, a integração otimizada `arn:aws:states:::lambda:invoke` permite configurar `FunctionName` e `Payload`. O exemplo [`../exemplos/lambda-integration/state-machine.json`](../exemplos/lambda-integration/state-machine.json) envia a entrada à função e seleciona o campo `Payload` da resposta.

## Integração com AWS SDK

O exemplo do README usa `arn:aws:states:::dynamodb:putItem` para gravar um item no DynamoDB. A máquina precisa de permissão `dynamodb:PutItem` para a tabela configurada, e os tipos de atributo enviados devem corresponder ao formato do DynamoDB.

## Outros serviços

O Step Functions também oferece integrações com serviços como SQS, SNS, ECS, AWS Batch, Glue, SageMaker, EventBridge e API Gateway. Confira na documentação o padrão de integração, os parâmetros aceitos e as permissões exigidas por cada tarefa.

## Cuidados antes de implantar

- Substitua nomes e ARNs de exemplo pelos recursos da sua conta e região.
- Configure apenas as permissões IAM necessárias para cada tarefa.
- Defina tratamento de erros e limites de tempo apropriados.
- Evite incluir credenciais ou segredos na definição da state machine.
- Teste a entrada e a saída de cada integração antes de conectar o workflow completo.

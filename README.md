# API com Validação de Dados e Tratamento Global de Erros

API REST desenvolvida em Node.js com Express e Zod para demonstrar validação de dados de entrada, exceções customizadas de regra de negócio e tratamento global padronizado de erros.

## Tecnologias Utilizadas

- Node.js
- Express
- Zod

## Estrutura do Projeto

```text
api-validacao-erros/
├── src/
│   ├── errors/
│   │   └── AppError.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   ├── routes/
│   │   └── usuarioRoutes.js
│   ├── schemas/
│   │   └── usuarioSchema.js
│   ├── app.js
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```
## Reflexão (Parte 4)

### Por que expor o "stack trace" diretamente para o usuário final é uma falha de segurança gravíssima?
Expor o *stack trace* diretamente ao usuário final revela informações sensíveis sobre o sistema, como a estrutura de pastas e nomes de arquivos do servidor, versões de bibliotecas utilizadas, trechos da lógica da aplicação e possíveis detalhes de infraestrutura ou configurações internas. Isso facilita que possíveis invasores mapeiem o ambiente e encontrem pontos vulneráveis para ataques direcionados. Em vez disso, o usuário final deve receber apenas uma mensagem genérica, enquanto o *stack trace* fica registrado apenas nos logs internos do servidor para a equipe técnica investigar.

### Como um padrão consistente de mensagens de erro ajuda os desenvolvedores frontend que vão consumir a API?
Um padrão consistente de erro — retornando sempre os mesmos campos, como `status`, `error`, `message`, `details` e `timestamp` — permite que o frontend trate as falhas de forma previsível e automatizada, sem depender de "achismo" ou de interpretar mensagens soltas. Assim, o time de frontend consegue exibir avisos claros ao usuário, destacar exatamente quais campos falharam na validação e aplicar comportamentos específicos para cada código HTTP (`400`, `404`, `409`, `422` e `500`) de maneira uniforme.

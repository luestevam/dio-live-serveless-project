# Serverless CRUD API com AWS Lambda e DynamoDB

![alt text](image-1.png) -- deu certo! 

Este projeto é uma implementação de uma API REST serverless usando AWS Lambda, API Gateway, e DynamoDB. A aplicação permite gerenciar itens através de operações CRUD (Create, Read, Update, Delete) em uma tabela DynamoDB.

## 🛠 Tecnologias Utilizadas

- **AWS Lambda** - Computação serverless
- **Amazon DynamoDB** - Banco de dados NoSQL serverless
- **Amazon API Gateway** - Gerenciamento de API REST
- **Serverless Framework** - Framework para desenvolvimento e deploy de aplicações serverless
- **Node.js** - Runtime de execução
- **AWS SDK** - SDK para interação com serviços AWS

## 📋 Pré-requisitos

- Node.js (v18 ou superior)
- AWS CLI configurado com suas credenciais
- Serverless Framework instalado (`npm install -g serverless`)
- Uma conta AWS com permissões para criar recursos (Lambda, DynamoDB, IAM)

## 🚀 Instalação e Deploy

1. Clone o repositório:
```bash
git clone [seu-repositorio]
cd [nome-do-diretorio]
```

2. Instale as dependências:
```bash
npm install
```

3. Deploy na AWS:
```bash
serverless deploy
```

## 📊 Estrutura do Projeto

```
├── src/
│   ├── handler.js        # Handler da função de teste
│   ├── insertItem.js     # Função para criar item
│   ├── fetchItems.js     # Função para listar todos os itens
│   ├── fetchItem.js      # Função para buscar item por ID
│   └── updateItem.js     # Função para atualizar item
├── serverless.yml        # Configuração do Serverless Framework
└── README.md
```

## 🔄 Endpoints da API

### POST /items
Cria um novo item.

**Payload:**
```json
{
    "item": "Nome do item"
}
```

**Resposta de Sucesso:**
```json
{
    "id": "uuid-gerado",
    "item": "Nome do item",
    "createdAt": "2025-11-07T14:00:00.000Z",
    "itemStatus": false
}
```

### GET /items
Lista todos os itens.

**Resposta:**
```json
[
    {
        "id": "uuid-1",
        "item": "Item 1",
        "createdAt": "2025-11-07T14:00:00.000Z",
        "itemStatus": false
    },
    {
        "id": "uuid-2",
        "item": "Item 2",
        "createdAt": "2025-11-07T14:30:00.000Z",
        "itemStatus": true
    }
]
```

### GET /items/{id}
Busca um item específico por ID.

**Resposta:**
```json
{
    "id": "uuid-1",
    "item": "Item 1",
    "createdAt": "2025-11-07T14:00:00.000Z",
    "itemStatus": false
}
```

### PUT /items/{id}
Atualiza o status de um item.

**Payload:**
```json
{
    "itemStatus": true
}
```

**Resposta:**
```json
{
    "id": "uuid-1",
    "item": "Item 1",
    "createdAt": "2025-11-07T14:00:00.000Z",
    "itemStatus": true
}
```

## 📦 Recursos AWS Criados

- **DynamoDB Table**: `ItemTableNew`
  - Partition Key: `id` (String)
  - Billing Mode: PAY_PER_REQUEST

- **Lambda Functions**:
  - `hello`: Função de teste
  - `insertItem`: Criação de itens
  - `fetchItems`: Listagem de itens
  - `fetchItem`: Busca de item por ID
  - `updateItem`: Atualização de status

- **IAM Role**: Com permissões para:
  - DynamoDB (PutItem, UpdateItem, DeleteItem, GetItem, Scan, Query)
  - CloudWatch Logs

## 🧪 Testes

Os endpoints podem ser testados usando ferramentas como Postman, curl ou qualquer cliente HTTP. Exemplo de teste bem-sucedido:

![alt text](image.png)

## 📝 Notas

- O projeto usa o modo PAY_PER_REQUEST do DynamoDB para otimização de custos
- Todas as funções Lambda incluem tratamento de erros e validação de input
- Os logs são enviados para o CloudWatch para monitoramento

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature
3. Commitar suas mudanças
4. Fazer push para a branch
5. Criar um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## ✨ Agradecimentos

- Digital Innovation One (DIO) pela oportunidade de aprendizado
- AWS por fornecer a infraestrutura
- Comunidade Serverless pelo suporte
# Clean Architecture: API de Listagem de Produtos

Projeto baseado no template oficial do curso ([devfullcycle/fc-clean-architecture](https://github.com/devfullcycle/fc-clean-architecture)).
Ele adiciona a camada de API (Web) para a entidade **Product**, seguindo o mesmo padrão já usado para **Customer**.

## O que foi implementado

| Camada | Arquivo | Descrição |
|---|---|---|
| Use Case | `src/usecase/product/list/list.product.usecase.ts` | `ListProductUseCase`: lista os produtos pelo repositório |
| Use Case | `src/usecase/product/create/create.product.usecase.ts` | `CreateProductUseCase`: cria produtos |
| API (rota) | `src/infrastructure/api/routes/product.route.ts` | `GET /product` e `POST /product` |
| API (presenter) | `src/infrastructure/api/presenters/product.presenter.ts` | Saída em XML quando `Accept: application/xml` |
| API (app) | `src/infrastructure/api/express.ts` | Registra a rota `/product` e o `ProductModel` no Sequelize |
| Teste E2E | `src/infrastructure/api/__tests__/product.e2e.spec.ts` | Requisições HTTP reais à API com `supertest` |
| Testes unitários | `src/usecase/product/**/*.unit.spec.ts` | Testes dos use cases de produto |

## Endpoints

### `GET /product`
Chama o use case `ListProduct` e retorna **200** com a lista de produtos.

```json
{
  "products": [
    { "id": "f565-...-5990", "name": "Caneta", "price": 2.5 }
  ]
}
```

Com o header `Accept: application/xml`, a mesma lista vem em XML:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<products>
  <product>
    <id>f565-...-5990</id>
    <name>Caneta</name>
    <price>2.5</price>
  </product>
</products>
```

### `POST /product`
Cria um produto. Body: `{ "name": "Caneta", "price": 2.5 }`. Retorna **200** com o produto criado, ou **500** se os dados forem inválidos.

## Pré-requisitos

- Node.js 18 ou superior (testado com Node 22)
- npm

> Observação: `sqlite3` foi atualizado de `5.0.2` para `5.1.7` (a versão antiga não instala mais no Node atual) e `@types/node` foi fixado na versão 16 (compatível com o TypeScript 4.5 do template).

## Instalação

```bash
npm install
```

## Como rodar a API

```bash
npm run dev
```

A API sobe em `http://localhost:3000` (ou na porta definida na variável `PORT`). O banco é SQLite em memória.

```bash
# criar um produto
curl -X POST http://localhost:3000/product \
  -H "Content-Type: application/json" \
  -d '{"name":"Caneta","price":2.5}'

# listar produtos (JSON)
curl http://localhost:3000/product

# listar produtos (XML)
curl -H "Accept: application/xml" http://localhost:3000/product
```

## Como rodar os testes

Todos os testes (checagem de tipos + unitários, integração e E2E):

```bash
npm test
```

Apenas os testes E2E de produto:

```bash
npx jest src/infrastructure/api/__tests__/product.e2e.spec.ts
```

Todos os testes E2E (produto e cliente):

```bash
npx jest e2e
```

Os testes E2E de produto verificam:
- `GET /product` retorna status **200**;
- o body JSON contém os produtos cadastrados (`id`, `name`, `price`);
- a lista vazia retorna `{ "products": [] }`;
- produtos criados via `POST /product` aparecem na listagem;
- a resposta em XML (`Accept: application/xml`) contém os produtos.

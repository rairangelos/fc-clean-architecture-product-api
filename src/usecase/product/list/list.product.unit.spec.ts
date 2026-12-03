import Product from "../../../domain/product/entity/product";
import ListProductUseCase from "./list.product.usecase";

const product1 = new Product("1", "Product 1", 10);
const product2 = new Product("2", "Product 2", 20);

const MockRepository = () => ({
  create: jest.fn(),
  find: jest.fn(),
  update: jest.fn(),
  findAll: jest.fn().mockReturnValue(Promise.resolve([product1, product2])),
});

describe("Unit test for listing product use case", () => {
  it("should list products", async () => {
    const repository = MockRepository();
    const usecase = new ListProductUseCase(repository);

    const output = await usecase.execute({});

    expect(output.products.length).toBe(2);
    expect(output.products[0]).toEqual({ id: "1", name: "Product 1", price: 10 });
    expect(output.products[1]).toEqual({ id: "2", name: "Product 2", price: 20 });
  });
});

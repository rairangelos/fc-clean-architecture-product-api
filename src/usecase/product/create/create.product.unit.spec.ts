import CreateProductUseCase from "./create.product.usecase";

const MockRepository = () => ({
  find: jest.fn(),
  findAll: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
});

describe("Unit test create product use case", () => {
  it("should create a product", async () => {
    const productRepository = MockRepository();
    const usecase = new CreateProductUseCase(productRepository);

    const output = await usecase.execute({ name: "Product 1", price: 10 });

    expect(output).toEqual({
      id: expect.any(String),
      name: "Product 1",
      price: 10,
    });
    expect(productRepository.create).toHaveBeenCalledTimes(1);
  });

  it("should throw an error when name is missing", async () => {
    const usecase = new CreateProductUseCase(MockRepository());

    await expect(usecase.execute({ name: "", price: 10 })).rejects.toThrow(
      "Name is required"
    );
  });

  it("should throw an error when price is negative", async () => {
    const usecase = new CreateProductUseCase(MockRepository());

    await expect(usecase.execute({ name: "Product", price: -1 })).rejects.toThrow(
      "Price must be greater than zero"
    );
  });
});

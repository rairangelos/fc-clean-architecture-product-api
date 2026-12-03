import { app, sequelize } from "../express";
import request from "supertest";
import ProductModel from "../../product/repository/sequelize/product.model";

describe("E2E test for product", () => {
  beforeEach(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("should create a product", async () => {
    const response = await request(app)
      .post("/product")
      .send({ name: "Product 1", price: 100 });

    expect(response.status).toBe(200);
    expect(response.body.id).toBeDefined();
    expect(response.body.name).toBe("Product 1");
    expect(response.body.price).toBe(100);
  });

  it("should not create a product with invalid data", async () => {
    const response = await request(app)
      .post("/product")
      .send({ name: "", price: 100 });

    expect(response.status).toBe(500);
  });

  it("should return an empty list when there are no products", async () => {
    const response = await request(app).get("/product").send();

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ products: [] });
  });

  it("should list all products", async () => {
    await ProductModel.create({ id: "1", name: "Product 1", price: 100 });
    await ProductModel.create({ id: "2", name: "Product 2", price: 200 });

    const listResponse = await request(app).get("/product").send();

    expect(listResponse.status).toBe(200);
    expect(listResponse.headers["content-type"]).toContain("application/json");
    expect(listResponse.body.products.length).toBe(2);
    expect(listResponse.body.products).toEqual([
      { id: "1", name: "Product 1", price: 100 },
      { id: "2", name: "Product 2", price: 200 },
    ]);
  });

  it("should list products created through the API", async () => {
    const created1 = await request(app)
      .post("/product")
      .send({ name: "Product A", price: 10 });
    const created2 = await request(app)
      .post("/product")
      .send({ name: "Product B", price: 20 });
    expect(created1.status).toBe(200);
    expect(created2.status).toBe(200);

    const listResponse = await request(app).get("/product").send();

    expect(listResponse.status).toBe(200);
    expect(listResponse.body.products.length).toBe(2);
    expect(listResponse.body.products[0]).toEqual({
      id: created1.body.id,
      name: "Product A",
      price: 10,
    });
    expect(listResponse.body.products[1]).toEqual({
      id: created2.body.id,
      name: "Product B",
      price: 20,
    });
  });

  it("should list all products in XML", async () => {
    await ProductModel.create({ id: "1", name: "Product 1", price: 100 });
    await ProductModel.create({ id: "2", name: "Product 2", price: 200 });

    const listResponseXML = await request(app)
      .get("/product")
      .set("Accept", "application/xml")
      .send();

    expect(listResponseXML.status).toBe(200);
    const expected = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<products>",
      "<product>",
      "<id>1</id>",
      "<name>Product 1</name>",
      "<price>100</price>",
      "<id>2</id>",
      "<name>Product 2</name>",
      "<price>200</price>",
      "</product>",
      "</products>",
    ];
    expected.forEach((s) => expect(listResponseXML.text).toContain(s));
  });
});

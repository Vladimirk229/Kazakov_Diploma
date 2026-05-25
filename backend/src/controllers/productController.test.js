const productService = require("../services/productService");
const productController = require("./productController");

jest.mock("../services/productService");

describe("productController", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {
      params: {},
      query: {},
      body: {},
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      send: jest.fn(),
    };

    next = jest.fn();

    jest.clearAllMocks();
  });

  describe("getAll", () => {
    test("повинен викликати productService.getAllProducts і повертати статус 200", async () => {
      req.query = {
        q: "laptop",
        category: "Computers",
      };

      const products = [
        {
          id: 1,
          name: "Laptop",
          description: "Gaming laptop",
          price: "1200.00",
          stock_quantity: 5,
          category: "Computers",
        },
      ];

      productService.getAllProducts.mockResolvedValue(products);

      await productController.getAll(req, res, next);

      expect(productService.getAllProducts).toHaveBeenCalledWith(req.query);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(products);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо productService.getAllProducts повертає помилку", async () => {
      const error = new Error("Помилка отримання товарів");

      productService.getAllProducts.mockRejectedValue(error);

      await productController.getAll(req, res, next);

      expect(productService.getAllProducts).toHaveBeenCalledWith(req.query);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("getById", () => {
    test("повинен викликати productService.getProductById і повертати статус 200", async () => {
      req.params.id = "1";

      const product = {
        id: 1,
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200.00",
        stock_quantity: 5,
        category: "Computers",
      };

      productService.getProductById.mockResolvedValue(product);

      await productController.getById(req, res, next);

      expect(productService.getProductById).toHaveBeenCalledWith("1");
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(product);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо productService.getProductById повертає помилку", async () => {
      req.params.id = "999";

      const error = new Error("Товар не знайдено");

      productService.getProductById.mockRejectedValue(error);

      await productController.getById(req, res, next);

      expect(productService.getProductById).toHaveBeenCalledWith("999");
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("create", () => {
    test("повинен викликати productService.createProduct і повертати статус 201", async () => {
      req.body = {
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200",
        stockQuantity: "5",
        category: "Computers",
      };

      const createdProduct = {
        id: 1,
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200.00",
        stock_quantity: 5,
        category: "Computers",
      };

      productService.createProduct.mockResolvedValue(createdProduct);

      await productController.create(req, res, next);

      expect(productService.createProduct).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(createdProduct);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо productService.createProduct повертає помилку", async () => {
      req.body = {
        name: "Laptop",
        price: "1200",
      };

      const error = new Error("Помилка створення товару");

      productService.createProduct.mockRejectedValue(error);

      await productController.create(req, res, next);

      expect(productService.createProduct).toHaveBeenCalledWith(req.body);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("update", () => {
    test("повинен викликати productService.updateProduct і повертати статус 200", async () => {
      req.params.id = "1";

      req.body = {
        name: "Updated Laptop",
        description: "Updated description",
        price: "1300",
        stockQuantity: "7",
        category: "Computers",
      };

      const updatedProduct = {
        id: 1,
        name: "Updated Laptop",
        description: "Updated description",
        price: "1300.00",
        stock_quantity: 7,
        category: "Computers",
      };

      productService.updateProduct.mockResolvedValue(updatedProduct);

      await productController.update(req, res, next);

      expect(productService.updateProduct).toHaveBeenCalledWith("1", req.body);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(updatedProduct);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо productService.updateProduct повертає помилку", async () => {
      req.params.id = "999";

      req.body = {
        name: "Updated Laptop",
        price: "1300",
      };

      const error = new Error("Товар не знайдено");

      productService.updateProduct.mockRejectedValue(error);

      await productController.update(req, res, next);

      expect(productService.updateProduct).toHaveBeenCalledWith("999", req.body);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("remove", () => {
    test("повинен викликати productService.deleteProduct і повертати статус 204", async () => {
      req.params.id = "1";

      productService.deleteProduct.mockResolvedValue({
        id: 1,
      });

      await productController.remove(req, res, next);

      expect(productService.deleteProduct).toHaveBeenCalledWith("1");
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо productService.deleteProduct повертає помилку", async () => {
      req.params.id = "999";

      const error = new Error("Товар не знайдено");

      productService.deleteProduct.mockRejectedValue(error);

      await productController.remove(req, res, next);

      expect(productService.deleteProduct).toHaveBeenCalledWith("999");
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.send).not.toHaveBeenCalled();
    });
  });
});
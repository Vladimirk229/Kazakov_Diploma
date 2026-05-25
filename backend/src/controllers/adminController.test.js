const productService = require("../services/productService");
const orderService = require("../services/orderService");
const adminController = require("./adminController");

jest.mock("../services/productService");
jest.mock("../services/orderService");

describe("adminController", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {
      params: {},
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

  describe("getAllOrders", () => {
    test("повинен викликати orderService.getAllOrders і повертати статус 200", async () => {
      const orders = [
        {
          id: 1,
          user_id: 1,
          total_price: 1200,
          status_id: 1,
          items: [],
        },
        {
          id: 2,
          user_id: 2,
          total_price: 500,
          status_id: 1,
          items: [],
        },
      ];

      orderService.getAllOrders.mockResolvedValue(orders);

      await adminController.getAllOrders(req, res, next);

      expect(orderService.getAllOrders).toHaveBeenCalledWith();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(orders);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо orderService.getAllOrders повертає помилку", async () => {
      const error = new Error("Помилка отримання замовлень");

      orderService.getAllOrders.mockRejectedValue(error);

      await adminController.getAllOrders(req, res, next);

      expect(orderService.getAllOrders).toHaveBeenCalledWith();
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("updateOrderStatus", () => {
    test("повинен викликати orderService.updateOrderStatus і повертати статус 200", async () => {
      req.params.id = "10";
      req.body = {
        status: "Processing",
      };

      const order = {
        id: 10,
        user_id: 1,
        total_price: 1200,
        status_id: 2,
        items: [],
      };

      orderService.updateOrderStatus.mockResolvedValue(order);

      await adminController.updateOrderStatus(req, res, next);

      expect(orderService.updateOrderStatus).toHaveBeenCalledWith(
        "10",
        "Processing"
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(order);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо orderService.updateOrderStatus повертає помилку", async () => {
      req.params.id = "999";
      req.body = {
        status: "Unknown",
      };

      const error = new Error("Невірний статус замовлення");

      orderService.updateOrderStatus.mockRejectedValue(error);

      await adminController.updateOrderStatus(req, res, next);

      expect(orderService.updateOrderStatus).toHaveBeenCalledWith(
        "999",
        "Unknown"
      );
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("createProduct", () => {
    test("повинен викликати productService.createProduct і повертати статус 201", async () => {
      req.body = {
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200",
        stockQuantity: "5",
        category: "Computers",
      };

      const product = {
        id: 1,
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200.00",
        stock_quantity: 5,
        category: "Computers",
      };

      productService.createProduct.mockResolvedValue(product);

      await adminController.createProduct(req, res, next);

      expect(productService.createProduct).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(product);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо productService.createProduct повертає помилку", async () => {
      req.body = {
        name: "Laptop",
        price: "1200",
      };

      const error = new Error("Помилка створення товару");

      productService.createProduct.mockRejectedValue(error);

      await adminController.createProduct(req, res, next);

      expect(productService.createProduct).toHaveBeenCalledWith(req.body);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("updateProduct", () => {
    test("повинен викликати productService.updateProduct і повертати статус 200", async () => {
      req.params.id = "1";
      req.body = {
        name: "Updated Laptop",
        description: "Updated description",
        price: "1300",
        stockQuantity: "7",
        category: "Computers",
      };

      const product = {
        id: 1,
        name: "Updated Laptop",
        description: "Updated description",
        price: "1300.00",
        stock_quantity: 7,
        category: "Computers",
      };

      productService.updateProduct.mockResolvedValue(product);

      await adminController.updateProduct(req, res, next);

      expect(productService.updateProduct).toHaveBeenCalledWith(
        "1",
        req.body
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(product);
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

      await adminController.updateProduct(req, res, next);

      expect(productService.updateProduct).toHaveBeenCalledWith(
        "999",
        req.body
      );
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("deleteProduct", () => {
    test("повинен викликати productService.deleteProduct і повертати статус 204", async () => {
      req.params.id = "1";

      productService.deleteProduct.mockResolvedValue({
        id: 1,
      });

      await adminController.deleteProduct(req, res, next);

      expect(productService.deleteProduct).toHaveBeenCalledWith("1");
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо productService.deleteProduct повертає помилку", async () => {
      req.params.id = "999";

      const error = new Error("Товар не знайдено");

      productService.deleteProduct.mockRejectedValue(error);

      await adminController.deleteProduct(req, res, next);

      expect(productService.deleteProduct).toHaveBeenCalledWith("999");
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.send).not.toHaveBeenCalled();
    });
  });
});
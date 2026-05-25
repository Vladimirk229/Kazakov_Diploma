const orderService = require("../services/orderService");
const orderController = require("./orderController");

jest.mock("../services/orderService");

describe("orderController", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {
      user: {
        id: 1,
      },
      params: {},
      body: {},
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    next = jest.fn();

    jest.clearAllMocks();
  });

  describe("createOrder", () => {
    test("повинен викликати orderService.createOrder і повертати статус 201", async () => {
      const order = {
        id: 1,
        user_id: 1,
        total_price: 1200,
        status_id: 1,
        items: [],
      };

      orderService.createOrder.mockResolvedValue(order);

      await orderController.createOrder(req, res, next);

      expect(orderService.createOrder).toHaveBeenCalledWith(1);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(order);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо orderService.createOrder повертає помилку", async () => {
      const error = new Error("Кошик порожній");

      orderService.createOrder.mockRejectedValue(error);

      await orderController.createOrder(req, res, next);

      expect(orderService.createOrder).toHaveBeenCalledWith(1);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("getMyOrders", () => {
    test("повинен викликати orderService.getUserOrders і повертати статус 200", async () => {
      const orders = [
        {
          id: 1,
          user_id: 1,
          total_price: 1200,
          status_id: 1,
          items: [],
        },
      ];

      orderService.getUserOrders.mockResolvedValue(orders);

      await orderController.getMyOrders(req, res, next);

      expect(orderService.getUserOrders).toHaveBeenCalledWith(1);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(orders);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо orderService.getUserOrders повертає помилку", async () => {
      const error = new Error("Помилка отримання замовлень");

      orderService.getUserOrders.mockRejectedValue(error);

      await orderController.getMyOrders(req, res, next);

      expect(orderService.getUserOrders).toHaveBeenCalledWith(1);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("getOrderById", () => {
    test("повинен викликати orderService.getOrderById і повертати статус 200", async () => {
      req.params.id = "10";

      const order = {
        id: 10,
        user_id: 1,
        total_price: 1200,
        status_id: 1,
        items: [],
      };

      orderService.getOrderById.mockResolvedValue(order);

      await orderController.getOrderById(req, res, next);

      expect(orderService.getOrderById).toHaveBeenCalledWith(1, "10");
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(order);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо orderService.getOrderById повертає помилку", async () => {
      req.params.id = "999";

      const error = new Error("Замовлення не знайдено");

      orderService.getOrderById.mockRejectedValue(error);

      await orderController.getOrderById(req, res, next);

      expect(orderService.getOrderById).toHaveBeenCalledWith(1, "999");
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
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

      await orderController.getAllOrders(req, res, next);

      expect(orderService.getAllOrders).toHaveBeenCalledWith();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(orders);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо orderService.getAllOrders повертає помилку", async () => {
      const error = new Error("Помилка отримання всіх замовлень");

      orderService.getAllOrders.mockRejectedValue(error);

      await orderController.getAllOrders(req, res, next);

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

      await orderController.updateOrderStatus(req, res, next);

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

      await orderController.updateOrderStatus(req, res, next);

      expect(orderService.updateOrderStatus).toHaveBeenCalledWith(
        "999",
        "Unknown"
      );
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });
});
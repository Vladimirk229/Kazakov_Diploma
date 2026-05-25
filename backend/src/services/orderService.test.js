const orderRepository = require("../repositories/orderRepository");
const orderItemRepository = require("../repositories/orderItemRepository");
const orderStatusRepository = require("../repositories/orderStatusRepository");
const cartRepository = require("../repositories/cartRepository");
const cartItemRepository = require("../repositories/cartItemRepository");
const productRepository = require("../repositories/productRepository");
const orderService = require("./orderService");

jest.mock("../repositories/orderRepository");
jest.mock("../repositories/orderItemRepository");
jest.mock("../repositories/orderStatusRepository");
jest.mock("../repositories/cartRepository");
jest.mock("../repositories/cartItemRepository");
jest.mock("../repositories/productRepository");

describe("orderService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("createOrder", () => {
    test("повинен створювати замовлення з кошика", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const cartItems = [
        {
          id: 1,
          cart_id: 1,
          product_id: 2,
          quantity: 2,
        },
        {
          id: 2,
          cart_id: 1,
          product_id: 3,
          quantity: 1,
        },
      ];

      const status = {
        id: 1,
        name: "New",
      };

      const product1 = {
        id: 2,
        name: "Laptop",
        price: "1200.00",
      };

      const product2 = {
        id: 3,
        name: "Mouse",
        price: "50.00",
      };

      const order = {
        id: 10,
        created_at: new Date("2026-01-01"),
        total_price: 2450,
        user_id: 1,
        status_id: 1,
      };

      const orderItems = [
        {
          id: 1,
          order_id: 10,
          product_id: 2,
          quantity: 2,
          price_at_order: "1200.00",
        },
        {
          id: 2,
          order_id: 10,
          product_id: 3,
          quantity: 1,
          price_at_order: "50.00",
        },
      ];

      cartRepository.findByUserId.mockResolvedValue(cart);
      cartItemRepository.findByCartId.mockResolvedValue(cartItems);
      orderStatusRepository.findByName.mockResolvedValue(status);
      productRepository.findById
        .mockResolvedValueOnce(product1)
        .mockResolvedValueOnce(product2)
        .mockResolvedValueOnce(product1)
        .mockResolvedValueOnce(product2);
      orderRepository.create.mockResolvedValue(order);
      orderItemRepository.create.mockResolvedValue({});
      cartItemRepository.deleteByCartId.mockResolvedValue(undefined);
      orderItemRepository.findByOrderId.mockResolvedValue(orderItems);

      const result = await orderService.createOrder(1);

      expect(cartRepository.findByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.findByCartId).toHaveBeenCalledWith(1);
      expect(orderStatusRepository.findByName).toHaveBeenCalledWith("New");
      expect(orderRepository.create).toHaveBeenCalledWith(
        expect.any(Date),
        2450,
        1,
        1
      );
      expect(orderItemRepository.create).toHaveBeenCalledTimes(2);
      expect(cartItemRepository.deleteByCartId).toHaveBeenCalledWith(1);
      expect(orderItemRepository.findByOrderId).toHaveBeenCalledWith(10);

      expect(result).toEqual({
        ...order,
        items: orderItems,
      });
    });

    test("повинен викидати помилку, якщо кошик користувача не знайдено", async () => {
      cartRepository.findByUserId.mockResolvedValue(undefined);

      await expect(orderService.createOrder(1)).rejects.toMatchObject({
        message: "Кошик порожній",
        statusCode: 400,
      });

      expect(cartRepository.findByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.findByCartId).not.toHaveBeenCalled();
      expect(orderRepository.create).not.toHaveBeenCalled();
    });

    test("повинен викидати помилку, якщо кошик порожній", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      cartRepository.findByUserId.mockResolvedValue(cart);
      cartItemRepository.findByCartId.mockResolvedValue([]);

      await expect(orderService.createOrder(1)).rejects.toMatchObject({
        message: "Кошик порожній",
        statusCode: 400,
      });

      expect(cartRepository.findByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.findByCartId).toHaveBeenCalledWith(1);
      expect(orderStatusRepository.findByName).not.toHaveBeenCalled();
      expect(orderRepository.create).not.toHaveBeenCalled();
    });

    test("повинен викидати помилку, якщо статус New не знайдено", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const cartItems = [
        {
          id: 1,
          cart_id: 1,
          product_id: 2,
          quantity: 2,
        },
      ];

      cartRepository.findByUserId.mockResolvedValue(cart);
      cartItemRepository.findByCartId.mockResolvedValue(cartItems);
      orderStatusRepository.findByName.mockResolvedValue(undefined);

      await expect(orderService.createOrder(1)).rejects.toMatchObject({
        message: "Статус замовлення не знайдено",
        statusCode: 500,
      });

      expect(cartRepository.findByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.findByCartId).toHaveBeenCalledWith(1);
      expect(orderStatusRepository.findByName).toHaveBeenCalledWith("New");
      expect(productRepository.findById).not.toHaveBeenCalled();
      expect(orderRepository.create).not.toHaveBeenCalled();
    });

    test("повинен викидати помилку, якщо товар з кошика не знайдено", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const cartItems = [
        {
          id: 1,
          cart_id: 1,
          product_id: 999,
          quantity: 2,
        },
      ];

      const status = {
        id: 1,
        name: "New",
      };

      cartRepository.findByUserId.mockResolvedValue(cart);
      cartItemRepository.findByCartId.mockResolvedValue(cartItems);
      orderStatusRepository.findByName.mockResolvedValue(status);
      productRepository.findById.mockResolvedValue(undefined);

      await expect(orderService.createOrder(1)).rejects.toMatchObject({
        message: "Товар не знайдено",
        statusCode: 404,
      });

      expect(productRepository.findById).toHaveBeenCalledWith(999);
      expect(orderRepository.create).not.toHaveBeenCalled();
      expect(orderItemRepository.create).not.toHaveBeenCalled();
      expect(cartItemRepository.deleteByCartId).not.toHaveBeenCalled();
    });
  });

  describe("getUserOrders", () => {
    test("повинен повертати список замовлень користувача з позиціями", async () => {
      const orders = [
        {
          id: 1,
          created_at: new Date("2026-01-01"),
          total_price: "1200.00",
          user_id: 1,
          status_id: 1,
        },
      ];

      const items = [
        {
          id: 1,
          order_id: 1,
          product_id: 2,
          quantity: 1,
          price_at_order: "1200.00",
        },
      ];

      orderRepository.findByUserId.mockResolvedValue(orders);
      orderItemRepository.findByOrderId.mockResolvedValue(items);

      const result = await orderService.getUserOrders(1);

      expect(orderRepository.findByUserId).toHaveBeenCalledWith(1);
      expect(orderItemRepository.findByOrderId).toHaveBeenCalledWith(1);

      expect(result).toEqual([
        {
          ...orders[0],
          items,
        },
      ]);
    });

    test("повинен повертати порожній список, якщо користувач не має замовлень", async () => {
      orderRepository.findByUserId.mockResolvedValue([]);

      const result = await orderService.getUserOrders(1);

      expect(orderRepository.findByUserId).toHaveBeenCalledWith(1);
      expect(orderItemRepository.findByOrderId).not.toHaveBeenCalled();
      expect(result).toEqual([]);
    });
  });

  describe("getOrderById", () => {
    test("повинен повертати замовлення з позиціями, якщо воно належить користувачу", async () => {
      const order = {
        id: 1,
        created_at: new Date("2026-01-01"),
        total_price: "1200.00",
        user_id: 1,
        status_id: 1,
      };

      const items = [
        {
          id: 1,
          order_id: 1,
          product_id: 2,
          quantity: 1,
          price_at_order: "1200.00",
        },
      ];

      orderRepository.findById.mockResolvedValue(order);
      orderItemRepository.findByOrderId.mockResolvedValue(items);

      const result = await orderService.getOrderById(1, 1);

      expect(orderRepository.findById).toHaveBeenCalledWith(1);
      expect(orderItemRepository.findByOrderId).toHaveBeenCalledWith(1);

      expect(result).toEqual({
        ...order,
        items,
      });
    });

    test("повинен викидати помилку, якщо замовлення не знайдено", async () => {
      orderRepository.findById.mockResolvedValue(undefined);

      await expect(orderService.getOrderById(1, 999)).rejects.toMatchObject({
        message: "Замовлення не знайдено",
        statusCode: 404,
      });

      expect(orderRepository.findById).toHaveBeenCalledWith(999);
      expect(orderItemRepository.findByOrderId).not.toHaveBeenCalled();
    });

    test("повинен викидати помилку, якщо замовлення належить іншому користувачу", async () => {
      const order = {
        id: 1,
        created_at: new Date("2026-01-01"),
        total_price: "1200.00",
        user_id: 2,
        status_id: 1,
      };

      orderRepository.findById.mockResolvedValue(order);

      await expect(orderService.getOrderById(1, 1)).rejects.toMatchObject({
        message: "Замовлення не знайдено",
        statusCode: 404,
      });

      expect(orderRepository.findById).toHaveBeenCalledWith(1);
      expect(orderItemRepository.findByOrderId).not.toHaveBeenCalled();
    });
  });

  describe("getAllOrders", () => {
    test("повинен повертати список усіх замовлень з позиціями", async () => {
      const orders = [
        {
          id: 1,
          created_at: new Date("2026-01-01"),
          total_price: "1200.00",
          user_id: 1,
          status_id: 1,
        },
        {
          id: 2,
          created_at: new Date("2026-01-02"),
          total_price: "50.00",
          user_id: 2,
          status_id: 1,
        },
      ];

      const itemsForFirstOrder = [
        {
          id: 1,
          order_id: 1,
          product_id: 2,
          quantity: 1,
          price_at_order: "1200.00",
        },
      ];

      const itemsForSecondOrder = [
        {
          id: 2,
          order_id: 2,
          product_id: 3,
          quantity: 1,
          price_at_order: "50.00",
        },
      ];

      orderRepository.findAll.mockResolvedValue(orders);
      orderItemRepository.findByOrderId
        .mockResolvedValueOnce(itemsForFirstOrder)
        .mockResolvedValueOnce(itemsForSecondOrder);

      const result = await orderService.getAllOrders();

      expect(orderRepository.findAll).toHaveBeenCalled();
      expect(orderItemRepository.findByOrderId).toHaveBeenCalledWith(1);
      expect(orderItemRepository.findByOrderId).toHaveBeenCalledWith(2);

      expect(result).toEqual([
        {
          ...orders[0],
          items: itemsForFirstOrder,
        },
        {
          ...orders[1],
          items: itemsForSecondOrder,
        },
      ]);
    });

    test("повинен повертати порожній список, якщо замовлень немає", async () => {
      orderRepository.findAll.mockResolvedValue([]);

      const result = await orderService.getAllOrders();

      expect(orderRepository.findAll).toHaveBeenCalled();
      expect(orderItemRepository.findByOrderId).not.toHaveBeenCalled();
      expect(result).toEqual([]);
    });
  });

  describe("updateOrderStatus", () => {
    test("повинен оновлювати статус замовлення", async () => {
      const status = {
        id: 2,
        name: "Processing",
      };

      const updatedOrder = {
        id: 1,
        created_at: new Date("2026-01-01"),
        total_price: "1200.00",
        user_id: 1,
        status_id: 2,
      };

      const items = [
        {
          id: 1,
          order_id: 1,
          product_id: 2,
          quantity: 1,
          price_at_order: "1200.00",
        },
      ];

      orderStatusRepository.findByName.mockResolvedValue(status);
      orderRepository.updateStatusById.mockResolvedValue(updatedOrder);
      orderItemRepository.findByOrderId.mockResolvedValue(items);

      const result = await orderService.updateOrderStatus(1, "Processing");

      expect(orderStatusRepository.findByName).toHaveBeenCalledWith(
        "Processing"
      );
      expect(orderRepository.updateStatusById).toHaveBeenCalledWith(1, 2);
      expect(orderItemRepository.findByOrderId).toHaveBeenCalledWith(1);

      expect(result).toEqual({
        ...updatedOrder,
        items,
      });
    });

    test("повинен викидати помилку, якщо статус не знайдено", async () => {
      orderStatusRepository.findByName.mockResolvedValue(undefined);

      await expect(
        orderService.updateOrderStatus(1, "Unknown")
      ).rejects.toMatchObject({
        message: "Невірний статус замовлення",
        statusCode: 400,
      });

      expect(orderStatusRepository.findByName).toHaveBeenCalledWith("Unknown");
      expect(orderRepository.updateStatusById).not.toHaveBeenCalled();
      expect(orderItemRepository.findByOrderId).not.toHaveBeenCalled();
    });

    test("повинен викидати помилку, якщо замовлення для оновлення не знайдено", async () => {
      const status = {
        id: 2,
        name: "Processing",
      };

      orderStatusRepository.findByName.mockResolvedValue(status);
      orderRepository.updateStatusById.mockResolvedValue(undefined);

      await expect(
        orderService.updateOrderStatus(999, "Processing")
      ).rejects.toMatchObject({
        message: "Замовлення не знайдено",
        statusCode: 404,
      });

      expect(orderStatusRepository.findByName).toHaveBeenCalledWith(
        "Processing"
      );
      expect(orderRepository.updateStatusById).toHaveBeenCalledWith(999, 2);
      expect(orderItemRepository.findByOrderId).not.toHaveBeenCalled();
    });
  });
});
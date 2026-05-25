const db = require("../config/db");
const orderRepository = require("./orderRepository");

jest.mock("../config/db");

describe("orderRepository", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("create", () => {
    test("повинен створювати замовлення", async () => {
      const createdAt = new Date("2026-01-01");
      const order = {
        id: 1,
        created_at: createdAt,
        total_price: "2500.00",
        user_id: 1,
        status_id: 1,
      };

      db.query.mockResolvedValue({
        rows: [order],
      });

      const result = await orderRepository.create(createdAt, 2500, 1, 1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO orders"),
        [createdAt, 2500, 1, 1]
      );

      expect(result).toEqual(order);
    });
  });

  describe("findById", () => {
    test("повинен повертати замовлення за існуючим id", async () => {
      const order = {
        id: 1,
        created_at: new Date("2026-01-01"),
        total_price: "2500.00",
        user_id: 1,
        status_id: 1,
      };

      db.query.mockResolvedValue({
        rows: [order],
      });

      const result = await orderRepository.findById(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE id = $1"),
        [1]
      );

      expect(result).toEqual(order);
    });

    test("повинен повертати undefined, якщо замовлення за id не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await orderRepository.findById(999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE id = $1"),
        [999]
      );

      expect(result).toBeUndefined();
    });
  });

  describe("findByUserId", () => {
    test("повинен повертати список замовлень користувача", async () => {
      const orders = [
        {
          id: 1,
          created_at: new Date("2026-01-01"),
          total_price: "2500.00",
          user_id: 1,
          status_id: 1,
        },
      ];

      db.query.mockResolvedValue({
        rows: orders,
      });

      const result = await orderRepository.findByUserId(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE user_id = $1"),
        [1]
      );

      expect(result).toEqual(orders);
    });

    test("повинен повертати порожній список, якщо користувач не має замовлень", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await orderRepository.findByUserId(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE user_id = $1"),
        [1]
      );

      expect(result).toEqual([]);
    });
  });

  describe("findAll", () => {
    test("повинен повертати список усіх замовлень", async () => {
      const orders = [
        {
          id: 1,
          created_at: new Date("2026-01-01"),
          total_price: "2500.00",
          user_id: 1,
          status_id: 1,
        },
        {
          id: 2,
          created_at: new Date("2026-01-02"),
          total_price: "1200.00",
          user_id: 2,
          status_id: 1,
        },
      ];

      db.query.mockResolvedValue({
        rows: orders,
      });

      const result = await orderRepository.findAll();

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("SELECT id, created_at, total_price, user_id, status_id")
      );

      expect(result).toEqual(orders);
    });

    test("повинен повертати порожній список, якщо замовлень немає", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await orderRepository.findAll();

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("SELECT id, created_at, total_price, user_id, status_id")
      );

      expect(result).toEqual([]);
    });
  });

  describe("updateStatusById", () => {
    test("повинен оновлювати статус замовлення за існуючим id", async () => {
      const updatedOrder = {
        id: 1,
        created_at: new Date("2026-01-01"),
        total_price: "2500.00",
        user_id: 1,
        status_id: 2,
      };

      db.query.mockResolvedValue({
        rows: [updatedOrder],
      });

      const result = await orderRepository.updateStatusById(1, 2);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE orders"),
        [2, 1]
      );

      expect(result).toEqual(updatedOrder);
    });

    test("повинен повертати undefined, якщо замовлення для оновлення не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await orderRepository.updateStatusById(999, 2);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE orders"),
        [2, 999]
      );

      expect(result).toBeUndefined();
    });
  });
});
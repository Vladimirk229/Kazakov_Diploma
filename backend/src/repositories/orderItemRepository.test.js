const db = require("../config/db");
const orderItemRepository = require("./orderItemRepository");

jest.mock("../config/db");

describe("orderItemRepository", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("create", () => {
    test("повинен створювати позицію замовлення", async () => {
      const orderItem = {
        id: 1,
        order_id: 1,
        product_id: 2,
        quantity: 3,
        price_at_order: "1200.00",
      };

      db.query.mockResolvedValue({
        rows: [orderItem],
      });

      const result = await orderItemRepository.create(1, 2, 3, 1200);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO order_items"),
        [1, 2, 3, 1200]
      );

      expect(result).toEqual(orderItem);
    });
  });

  describe("findByOrderId", () => {
    test("повинен повертати список позицій замовлення", async () => {
      const items = [
        {
          id: 1,
          order_id: 1,
          product_id: 2,
          quantity: 3,
          price_at_order: "1200.00",
          name: "Laptop",
          category: "Computers",
        },
      ];

      db.query.mockResolvedValue({
        rows: items,
      });

      const result = await orderItemRepository.findByOrderId(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE oi.order_id = $1"),
        [1]
      );

      expect(result).toEqual(items);
    });

    test("повинен повертати порожній список, якщо замовлення не має позицій", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await orderItemRepository.findByOrderId(999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE oi.order_id = $1"),
        [999]
      );

      expect(result).toEqual([]);
    });
  });
});
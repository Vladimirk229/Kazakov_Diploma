const db = require("../config/db");
const cartItemRepository = require("./cartItemRepository");

jest.mock("../config/db");

describe("cartItemRepository", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("findByCartId", () => {
    test("повинен повертати список позицій кошика", async () => {
      const items = [
        {
          id: 1,
          cart_id: 1,
          product_id: 2,
          quantity: 3,
          name: "Laptop",
          price: "1200.00",
          category: "Computers",
        },
      ];

      db.query.mockResolvedValue({
        rows: items,
      });

      const result = await cartItemRepository.findByCartId(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE ci.cart_id = $1"),
        [1]
      );

      expect(result).toEqual(items);
    });

    test("повинен повертати порожній список, якщо позицій у кошику немає", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await cartItemRepository.findByCartId(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE ci.cart_id = $1"),
        [1]
      );

      expect(result).toEqual([]);
    });
  });

  describe("findByCartIdAndProductId", () => {
    test("повинен повертати позицію кошика за cartId і productId", async () => {
      const item = {
        id: 1,
        cart_id: 1,
        product_id: 2,
        quantity: 3,
      };

      db.query.mockResolvedValue({
        rows: [item],
      });

      const result = await cartItemRepository.findByCartIdAndProductId(1, 2);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE cart_id = $1 AND product_id = $2"),
        [1, 2]
      );

      expect(result).toEqual(item);
    });

    test("повинен повертати undefined, якщо позицію за cartId і productId не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await cartItemRepository.findByCartIdAndProductId(1, 999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE cart_id = $1 AND product_id = $2"),
        [1, 999]
      );

      expect(result).toBeUndefined();
    });
  });

  describe("create", () => {
    test("повинен створювати позицію кошика", async () => {
      const item = {
        id: 1,
        cart_id: 1,
        product_id: 2,
        quantity: 3,
      };

      db.query.mockResolvedValue({
        rows: [item],
      });

      const result = await cartItemRepository.create(1, 2, 3);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO cart_items"),
        [1, 2, 3]
      );

      expect(result).toEqual(item);
    });
  });

  describe("updateQuantityById", () => {
    test("повинен оновлювати кількість позиції кошика", async () => {
      const item = {
        id: 1,
        cart_id: 1,
        product_id: 2,
        quantity: 5,
      };

      db.query.mockResolvedValue({
        rows: [item],
      });

      const result = await cartItemRepository.updateQuantityById(1, 5);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE cart_items"),
        [5, 1]
      );

      expect(result).toEqual(item);
    });

    test("повинен повертати undefined, якщо позицію для оновлення не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await cartItemRepository.updateQuantityById(999, 5);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE cart_items"),
        [5, 999]
      );

      expect(result).toBeUndefined();
    });
  });

  describe("deleteById", () => {
    test("повинен видаляти позицію кошика за id", async () => {
      const deletedItem = {
        id: 1,
      };

      db.query.mockResolvedValue({
        rows: [deletedItem],
      });

      const result = await cartItemRepository.deleteById(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("DELETE FROM cart_items"),
        [1]
      );

      expect(result).toEqual(deletedItem);
    });

    test("повинен повертати undefined, якщо позицію для видалення не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await cartItemRepository.deleteById(999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("DELETE FROM cart_items"),
        [999]
      );

      expect(result).toBeUndefined();
    });
  });

  describe("deleteByCartId", () => {
    test("повинен видаляти всі позиції кошика за cartId", async () => {
      db.query.mockResolvedValue({});

      const result = await cartItemRepository.deleteByCartId(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE cart_id = $1"),
        [1]
      );

      expect(result).toBeUndefined();
    });
  });
});
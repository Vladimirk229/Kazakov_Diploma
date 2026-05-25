const db = require("../config/db");
const cartRepository = require("./cartRepository");

jest.mock("../config/db");

describe("cartRepository", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("findByUserId", () => {
    test("повинен повертати кошик користувача, якщо він існує", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      db.query.mockResolvedValue({
        rows: [cart],
      });

      const result = await cartRepository.findByUserId(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE user_id = $1"),
        [1]
      );

      expect(result).toEqual(cart);
    });

    test("повинен повертати undefined, якщо кошик користувача не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await cartRepository.findByUserId(999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE user_id = $1"),
        [999]
      );

      expect(result).toBeUndefined();
    });
  });

  describe("createForUser", () => {
    test("повинен створювати кошик для користувача", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      db.query.mockResolvedValue({
        rows: [cart],
      });

      const result = await cartRepository.createForUser(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO carts"),
        [1]
      );

      expect(result).toEqual(cart);
    });
  });

  describe("getOrCreateByUserId", () => {
    test("повинен повертати існуючий кошик, якщо він уже є", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      db.query.mockResolvedValueOnce({
        rows: [cart],
      });

      const result = await cartRepository.getOrCreateByUserId(1);

      expect(db.query).toHaveBeenCalledTimes(1);
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE user_id = $1"),
        [1]
      );

      expect(result).toEqual(cart);
    });

    test("повинен створювати новий кошик, якщо кошика ще немає", async () => {
      const newCart = {
        id: 2,
        user_id: 1,
      };

      db.query
        .mockResolvedValueOnce({
          rows: [],
        })
        .mockResolvedValueOnce({
          rows: [newCart],
        });

      const result = await cartRepository.getOrCreateByUserId(1);

      expect(db.query).toHaveBeenCalledTimes(2);

      expect(db.query).toHaveBeenNthCalledWith(
        1,
        expect.stringContaining("WHERE user_id = $1"),
        [1]
      );

      expect(db.query).toHaveBeenNthCalledWith(
        2,
        expect.stringContaining("INSERT INTO carts"),
        [1]
      );

      expect(result).toEqual(newCart);
    });
  });
});
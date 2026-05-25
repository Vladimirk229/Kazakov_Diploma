const db = require("../config/db");
const orderStatusRepository = require("./orderStatusRepository");

jest.mock("../config/db");

describe("orderStatusRepository", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("findByName", () => {
    test("повинен повертати статус замовлення за існуючою назвою", async () => {
      const status = {
        id: 1,
        name: "New",
      };

      db.query.mockResolvedValue({
        rows: [status],
      });

      const result = await orderStatusRepository.findByName("New");

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE name = $1"),
        ["New"]
      );

      expect(result).toEqual(status);
    });

    test("повинен повертати undefined, якщо статус за назвою не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await orderStatusRepository.findByName("Unknown");

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE name = $1"),
        ["Unknown"]
      );

      expect(result).toBeUndefined();
    });
  });

  describe("findById", () => {
    test("повинен повертати статус замовлення за існуючим id", async () => {
      const status = {
        id: 1,
        name: "New",
      };

      db.query.mockResolvedValue({
        rows: [status],
      });

      const result = await orderStatusRepository.findById(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE id = $1"),
        [1]
      );

      expect(result).toEqual(status);
    });

    test("повинен повертати undefined, якщо статус за id не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await orderStatusRepository.findById(999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE id = $1"),
        [999]
      );

      expect(result).toBeUndefined();
    });
  });

  describe("findAll", () => {
    test("повинен повертати список усіх статусів замовлень", async () => {
      const statuses = [
        {
          id: 1,
          name: "New",
        },
        {
          id: 2,
          name: "Processing",
        },
      ];

      db.query.mockResolvedValue({
        rows: statuses,
      });

      const result = await orderStatusRepository.findAll();

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("SELECT id, name")
      );

      expect(result).toEqual(statuses);
    });
  });
});
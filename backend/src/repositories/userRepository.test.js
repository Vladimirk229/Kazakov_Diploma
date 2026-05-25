const db = require("../config/db");
const userRepository = require("./userRepository");

jest.mock("../config/db");

describe("userRepository", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("createUser", () => {
    test("повинен створювати нового користувача з переданою роллю", async () => {
      const createdUser = {
        id: 1,
        email: "test@example.com",
        name: "Volodymyr",
        role: "admin",
      };

      db.query.mockResolvedValue({
        rows: [createdUser],
      });

      const result = await userRepository.createUser(
        "test@example.com",
        "hashed_password",
        "Volodymyr",
        "admin"
      );

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO users"),
        ["test@example.com", "hashed_password", "Volodymyr", "admin"]
      );

      expect(result).toEqual(createdUser);
    });

    test("повинен створювати нового користувача з роллю user, якщо role не передано", async () => {
      const createdUser = {
        id: 1,
        email: "test@example.com",
        name: "Volodymyr",
        role: "user",
      };

      db.query.mockResolvedValue({
        rows: [createdUser],
      });

      const result = await userRepository.createUser(
        "test@example.com",
        "hashed_password",
        "Volodymyr"
      );

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO users"),
        ["test@example.com", "hashed_password", "Volodymyr", "user"]
      );

      expect(result).toEqual(createdUser);
    });
  });

  describe("findByEmail", () => {
    test("повинен повертати користувача за існуючим email", async () => {
      const user = {
        id: 1,
        email: "test@example.com",
        password: "hashed_password",
        name: "Volodymyr",
        role: "user",
      };

      db.query.mockResolvedValue({
        rows: [user],
      });

      const result = await userRepository.findByEmail("test@example.com");

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE email = $1"),
        ["test@example.com"]
      );

      expect(result).toEqual(user);
    });

    test("повинен повертати undefined, якщо користувача з email не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await userRepository.findByEmail("unknown@example.com");

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE email = $1"),
        ["unknown@example.com"]
      );

      expect(result).toBeUndefined();
    });
  });

  describe("findById", () => {
    test("повинен повертати користувача за існуючим id", async () => {
      const user = {
        id: 1,
        email: "test@example.com",
        name: "Volodymyr",
        role: "user",
      };

      db.query.mockResolvedValue({
        rows: [user],
      });

      const result = await userRepository.findById(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE id = $1"),
        [1]
      );

      expect(result).toEqual(user);
    });

    test("повинен повертати undefined, якщо користувача з id не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await userRepository.findById(999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE id = $1"),
        [999]
      );

      expect(result).toBeUndefined();
    });
  });
});
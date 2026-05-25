const bcrypt = require("bcrypt");
const { hashPassword, verifyPassword } = require("./password");

jest.mock("bcrypt");

describe("password utils", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("hashPassword", () => {
    test("повинен хешувати пароль", async () => {
      bcrypt.hash.mockResolvedValue("hashed_password");

      const result = await hashPassword("123456");

      expect(bcrypt.hash).toHaveBeenCalledWith("123456", 10);
      expect(result).toBe("hashed_password");
    });
  });

  describe("verifyPassword", () => {
    test("повинен повертати true, якщо пароль правильний", async () => {
      bcrypt.compare.mockResolvedValue(true);

      const result = await verifyPassword("123456", "hashed_password");

      expect(bcrypt.compare).toHaveBeenCalledWith("123456", "hashed_password");
      expect(result).toBe(true);
    });

    test("повинен повертати false, якщо пароль неправильний", async () => {
      bcrypt.compare.mockResolvedValue(false);

      const result = await verifyPassword("wrong_password", "hashed_password");

      expect(bcrypt.compare).toHaveBeenCalledWith(
        "wrong_password",
        "hashed_password"
      );
      expect(result).toBe(false);
    });
  });
});
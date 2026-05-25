const userRepository = require("../repositories/userRepository");
const passwordUtils = require("../utils/password");
const tokenUtils = require("../utils/token");
const authService = require("./authService");

jest.mock("../repositories/userRepository");
jest.mock("../utils/password");
jest.mock("../utils/token");

describe("authService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("register", () => {
    test("повинен створювати нового користувача, якщо email ще не існує", async () => {
      userRepository.findByEmail.mockResolvedValue(null);
      passwordUtils.hashPassword.mockResolvedValue("hashed_password");
      userRepository.createUser.mockResolvedValue({
        id: 1,
        email: "test@example.com",
        name: "Volodymyr",
        role: "user",
      });

      const result = await authService.register(
        "test@example.com",
        "123456",
        "Volodymyr"
      );

      expect(userRepository.findByEmail).toHaveBeenCalledWith("test@example.com");
      expect(passwordUtils.hashPassword).toHaveBeenCalledWith("123456");
      expect(userRepository.createUser).toHaveBeenCalledWith(
        "test@example.com",
        "hashed_password",
        "Volodymyr"
      );

      expect(result).toEqual({
        id: 1,
        email: "test@example.com",
        name: "Volodymyr",
        role: "user",
      });
    });

    test("повинен викидати помилку, якщо користувач з таким email вже існує", async () => {
      userRepository.findByEmail.mockResolvedValue({
        id: 1,
        email: "test@example.com",
      });

      await expect(
        authService.register("test@example.com", "123456", "Volodymyr")
      ).rejects.toMatchObject({
        message: "Користувач з таким email вже існує",
        statusCode: 400,
      });

      expect(userRepository.findByEmail).toHaveBeenCalledWith("test@example.com");
      expect(passwordUtils.hashPassword).not.toHaveBeenCalled();
      expect(userRepository.createUser).not.toHaveBeenCalled();
    });
  });

  describe("login", () => {
    test("повинен повертати token, якщо email і пароль правильні", async () => {
      userRepository.findByEmail.mockResolvedValue({
        id: 1,
        email: "test@example.com",
        password: "hashed_password",
        role: "user",
      });

      passwordUtils.verifyPassword.mockResolvedValue(true);
      tokenUtils.generateToken.mockReturnValue("test_token");

      const result = await authService.login("test@example.com", "123456");

      expect(userRepository.findByEmail).toHaveBeenCalledWith("test@example.com");
      expect(passwordUtils.verifyPassword).toHaveBeenCalledWith(
        "123456",
        "hashed_password"
      );
      expect(tokenUtils.generateToken).toHaveBeenCalledWith({
        id: 1,
        role: "user",
      });

      expect(result).toEqual({
        token: "test_token",
      });
    });

    test("повинен викидати помилку, якщо користувача з таким email не знайдено", async () => {
      userRepository.findByEmail.mockResolvedValue(null);

      await expect(
        authService.login("test@example.com", "123456")
      ).rejects.toMatchObject({
        message: "Невірний email або пароль",
        statusCode: 401,
      });

      expect(userRepository.findByEmail).toHaveBeenCalledWith("test@example.com");
      expect(passwordUtils.verifyPassword).not.toHaveBeenCalled();
      expect(tokenUtils.generateToken).not.toHaveBeenCalled();
    });

    test("повинен викидати помилку, якщо пароль неправильний", async () => {
      userRepository.findByEmail.mockResolvedValue({
        id: 1,
        email: "test@example.com",
        password: "hashed_password",
        role: "user",
      });

      passwordUtils.verifyPassword.mockResolvedValue(false);

      await expect(
        authService.login("test@example.com", "123456")
      ).rejects.toMatchObject({
        message: "Невірний email або пароль",
        statusCode: 401,
      });

      expect(userRepository.findByEmail).toHaveBeenCalledWith("test@example.com");
      expect(passwordUtils.verifyPassword).toHaveBeenCalledWith(
        "123456",
        "hashed_password"
      );
      expect(tokenUtils.generateToken).not.toHaveBeenCalled();
    });
  });
});
const authService = require("../services/authService");
const authController = require("./authController");

jest.mock("../services/authService");

describe("authController", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {
      body: {},
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    next = jest.fn();

    jest.clearAllMocks();
  });

  describe("register", () => {
    test("повинен викликати authService.register і повертати статус 201", async () => {
      req.body = {
        email: "test@example.com",
        password: "123456",
        name: "Volodymyr",
      };

      const user = {
        id: 1,
        email: "test@example.com",
        name: "Volodymyr",
        role: "user",
      };

      authService.register.mockResolvedValue(user);

      await authController.register(req, res, next);

      expect(authService.register).toHaveBeenCalledWith(
        "test@example.com",
        "123456",
        "Volodymyr"
      );
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(user);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо authService.register повертає помилку", async () => {
      req.body = {
        email: "test@example.com",
        password: "123456",
        name: "Volodymyr",
      };

      const error = new Error("Користувач з таким email вже існує");

      authService.register.mockRejectedValue(error);

      await authController.register(req, res, next);

      expect(authService.register).toHaveBeenCalledWith(
        "test@example.com",
        "123456",
        "Volodymyr"
      );
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("login", () => {
    test("повинен викликати authService.login і повертати статус 200", async () => {
      req.body = {
        email: "test@example.com",
        password: "123456",
      };

      const result = {
        token: "test_token",
      };

      authService.login.mockResolvedValue(result);

      await authController.login(req, res, next);

      expect(authService.login).toHaveBeenCalledWith(
        "test@example.com",
        "123456"
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(result);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо authService.login повертає помилку", async () => {
      req.body = {
        email: "test@example.com",
        password: "wrong_password",
      };

      const error = new Error("Невірний email або пароль");

      authService.login.mockRejectedValue(error);

      await authController.login(req, res, next);

      expect(authService.login).toHaveBeenCalledWith(
        "test@example.com",
        "wrong_password"
      );
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });
});
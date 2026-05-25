const authMiddleware = require("./authMiddleware");
const { verifyToken } = require("../utils/token");

jest.mock("../utils/token");

describe("authMiddleware", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {
      headers: {},
    };

    res = {};
    next = jest.fn();

    jest.clearAllMocks();
  });

  test("повинен перевіряти коректний Bearer token, записувати payload у req.user і викликати next()", () => {
    const payload = {
      id: 1,
      role: "user",
    };

    req.headers.authorization = "Bearer valid_token";
    verifyToken.mockReturnValue(payload);

    authMiddleware(req, res, next);

    expect(verifyToken).toHaveBeenCalledWith("valid_token");
    expect(req.user).toEqual(payload);
    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith();
  });

  test("повинен передати помилку, якщо заголовок authorization відсутній", () => {
    authMiddleware(req, res, next);

    expect(verifyToken).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledTimes(1);

    const error = next.mock.calls[0][0];

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Відсутній токен авторизації");
    expect(error.statusCode).toBe(401);
  });

  test("повинен передати помилку, якщо формат токена некоректний", () => {
    req.headers.authorization = "InvalidFormatToken";

    authMiddleware(req, res, next);

    expect(verifyToken).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledTimes(1);

    const error = next.mock.calls[0][0];

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Некоректний формат токена");
    expect(error.statusCode).toBe(401);
  });

  test("повинен передати помилку, якщо тип токена не Bearer", () => {
    req.headers.authorization = "Basic valid_token";

    authMiddleware(req, res, next);

    expect(verifyToken).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledTimes(1);

    const error = next.mock.calls[0][0];

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Некоректний формат токена");
    expect(error.statusCode).toBe(401);
  });

  test("повинен передати помилку, якщо токен недійсний або прострочений", () => {
    req.headers.authorization = "Bearer invalid_token";

    verifyToken.mockImplementation(() => {
      throw new Error("jwt expired");
    });

    authMiddleware(req, res, next);

    expect(verifyToken).toHaveBeenCalledWith("invalid_token");
    expect(next).toHaveBeenCalledTimes(1);

    const error = next.mock.calls[0][0];

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Недійсний або прострочений токен");
    expect(error.statusCode).toBe(401);
  });
});
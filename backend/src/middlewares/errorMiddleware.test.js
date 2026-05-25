const errorMiddleware = require("./errorMiddleware");

describe("errorMiddleware", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {};
    next = jest.fn();

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("повинен повертати statusCode і message з помилки", () => {
    const error = new Error("Тестова помилка");
    error.statusCode = 400;

    errorMiddleware(error, req, res, next);

    expect(console.error).toHaveBeenCalledWith(error);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: "Тестова помилка",
    });
  });

  test("повинен повертати status, якщо statusCode відсутній", () => {
    const error = new Error("Помилка доступу");
    error.status = 403;

    errorMiddleware(error, req, res, next);

    expect(console.error).toHaveBeenCalledWith(error);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
      error: "Помилка доступу",
    });
  });

  test("повинен повертати status 500, якщо statusCode і status відсутні", () => {
    const error = new Error("Невідома помилка");

    errorMiddleware(error, req, res, next);

    expect(console.error).toHaveBeenCalledWith(error);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      error: "Невідома помилка",
    });
  });

  test("повинен повертати стандартне повідомлення, якщо message відсутній", () => {
    const error = {
      statusCode: 500,
    };

    errorMiddleware(error, req, res, next);

    expect(console.error).toHaveBeenCalledWith(error);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      error: "Внутрішня помилка сервера",
    });
  });
});
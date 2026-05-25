const {
  AppError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
} = require("./error");

describe("error utils", () => {
  describe("AppError", () => {
    test("повинен створювати помилку з переданим message і statusCode", () => {
      const error = new AppError("Тестова помилка", 418);

      expect(error).toBeInstanceOf(Error);
      expect(error.message).toBe("Тестова помилка");
      expect(error.statusCode).toBe(418);
    });

    test("повинен створювати помилку зі statusCode 500, якщо statusCode не передано", () => {
      const error = new AppError("Внутрішня помилка");

      expect(error).toBeInstanceOf(Error);
      expect(error.message).toBe("Внутрішня помилка");
      expect(error.statusCode).toBe(500);
    });
  });

  describe("BadRequestError", () => {
    test("повинен створювати помилку зі statusCode 400", () => {
      const error = new BadRequestError();

      expect(error).toBeInstanceOf(AppError);
      expect(error.message).toBe("Некоректний запит");
      expect(error.statusCode).toBe(400);
    });
  });

  describe("UnauthorizedError", () => {
    test("повинен створювати помилку зі statusCode 401", () => {
      const error = new UnauthorizedError();

      expect(error).toBeInstanceOf(AppError);
      expect(error.message).toBe("Неавторизовано");
      expect(error.statusCode).toBe(401);
    });
  });

  describe("ForbiddenError", () => {
    test("повинен створювати помилку зі statusCode 403", () => {
      const error = new ForbiddenError();

      expect(error).toBeInstanceOf(AppError);
      expect(error.message).toBe("Недостатньо прав доступу");
      expect(error.statusCode).toBe(403);
    });
  });

  describe("NotFoundError", () => {
    test("повинен створювати помилку зі statusCode 404", () => {
      const error = new NotFoundError();

      expect(error).toBeInstanceOf(AppError);
      expect(error.message).toBe("Ресурс не знайдено");
      expect(error.statusCode).toBe(404);
    });
  });
});
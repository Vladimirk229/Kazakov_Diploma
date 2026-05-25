const roleMiddleware = require("./roleMiddleware");

describe("roleMiddleware", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    res = {};
    next = jest.fn();
  });

  test("повинен викликати next(), якщо користувач має потрібну роль", () => {
    req = {
      user: {
        id: 1,
        role: "admin",
      },
    };

    const middleware = roleMiddleware("admin");

    middleware(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith();
  });

  test("повинен передати помилку, якщо req.user відсутній", () => {
    req = {};

    const middleware = roleMiddleware("admin");

    middleware(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);

    const error = next.mock.calls[0][0];

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Недостатньо прав доступу");
    expect(error.statusCode).toBe(403);
  });

  test("повинен передати помилку, якщо роль користувача не відповідає потрібній", () => {
    req = {
      user: {
        id: 1,
        role: "user",
      },
    };

    const middleware = roleMiddleware("admin");

    middleware(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);

    const error = next.mock.calls[0][0];

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Недостатньо прав доступу");
    expect(error.statusCode).toBe(403);
  });
});
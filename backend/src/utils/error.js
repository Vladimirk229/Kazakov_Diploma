class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

class BadRequestError extends AppError {
  constructor(message = "Некоректний запит") {
    super(message, 400);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Неавторизовано") {
    super(message, 401);
  }
}

class ForbiddenError extends AppError {
  constructor(message = "Недостатньо прав доступу") {
    super(message, 403);
  }
}

class NotFoundError extends AppError {
  constructor(message = "Ресурс не знайдено") {
    super(message, 404);
  }
}

module.exports = {
  AppError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
};

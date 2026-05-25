const { verifyToken } = require("../utils/token");

// Перевірка JWT і отримання даних користувача
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    const error = new Error("Відсутній токен авторизації");
    error.statusCode = 401;
    return next(error);
  }

  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    const error = new Error("Некоректний формат токена");
    error.statusCode = 401;
    return next(error);
  }

  try {
    const payload = verifyToken(token);
    req.user = payload;
    next();
  } catch (err) {
    const error = new Error("Недійсний або прострочений токен");
    error.statusCode = 401;
    next(error);
  }
};

module.exports = authMiddleware;

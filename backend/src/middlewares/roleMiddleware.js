// Перевірка ролі користувача
const roleMiddleware = (requiredRole) => {
  return (req, res, next) => {
    if (!req.user || req.user.role !== requiredRole) {
      const error = new Error("Недостатньо прав доступу");
      error.statusCode = 403;
      return next(error);
    }
    next();
  };
};

module.exports = roleMiddleware;

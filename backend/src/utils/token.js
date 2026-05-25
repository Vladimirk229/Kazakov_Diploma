const jwt = require("jsonwebtoken");
const env = require("../config/env");

// Створення JWT-токена для користувача
const generateToken = (payload) => {
  return jwt.sign(payload, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
  });
};

// Перевірка та декодування JWT-токена
const verifyToken = (token) => {
  return jwt.verify(token, env.jwt.secret);
};

module.exports = {
  generateToken,
  verifyToken,
};

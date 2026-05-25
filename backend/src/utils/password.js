const bcrypt = require("bcrypt");

// Кількість раундів хешування (чим більше, тим повільніше, але безпечніше)
const SALT_ROUNDS = 10;

// Хешування пароля перед збереженням у базі
const hashPassword = async (plainPassword) => {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
};

// Перевірка введеного пароля з хешем із бази
const verifyPassword = async (plainPassword, passwordHash) => {
  return bcrypt.compare(plainPassword, passwordHash);
};

module.exports = {
  hashPassword,
  verifyPassword,
};

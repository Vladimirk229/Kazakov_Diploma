const dotenv = require("dotenv");

// Завантаження змінних середовища з .env
dotenv.config();

// Перевірка обовʼязкових змінних
const requiredEnv = [
  "PORT",
  "DB_HOST",
  "DB_PORT",
  "DB_NAME",
  "DB_USER",
  "DB_PASSWORD",
  "JWT_SECRET",
  "JWT_EXPIRES_IN",
];

requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Відсутня змінна середовища ${key}`);
  }
});

// Експорт конфігурації у зручному вигляді
module.exports = {
  port: Number(process.env.PORT),
  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
};

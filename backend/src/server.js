require("dotenv").config();

const app = require("./app");

// Отримання порту з env або використання значення за замовчуванням
const PORT = Number(process.env.PORT) || 3000;

// Запуск HTTP сервера
app.listen(PORT, () => {
  console.log(`Backend запущено на порту ${PORT}`);
});

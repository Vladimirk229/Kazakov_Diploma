const { Pool } = require("pg");
const env = require("./env");

// Створення пулу підключень до PostgreSQL
const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  database: env.db.name,
  user: env.db.user,
  password: env.db.password,
});

// Універсальна функція виконання SQL-запитів
const query = async (text, params = []) => {
  const result = await pool.query(text, params);
  return result;
};

module.exports = {
  pool,
  query,
};

console.log("DB connection:", {
  host: env.db.host,
  port: env.db.port,
  database: env.db.name,
  user: env.db.user,
  password: env.db.password,
});

const db = require("../config/db");

// Отримати кошик користувача (якщо існує)
const findByUserId = async (userId) => {
  const query = `
    SELECT id, user_id
    FROM carts
    WHERE user_id = $1
  `;
  const result = await db.query(query, [Number(userId)]);
  return result.rows[0];
};

// Створити кошик для користувача
const createForUser = async (userId) => {
  const query = `
    INSERT INTO carts (user_id)
    VALUES ($1)
    RETURNING id, user_id
  `;
  const result = await db.query(query, [Number(userId)]);
  return result.rows[0];
};

// Отримати або створити кошик для користувача
const getOrCreateByUserId = async (userId) => {
  const existing = await findByUserId(userId);
  if (existing) return existing;
  return createForUser(userId);
};

module.exports = {
  findByUserId,
  createForUser,
  getOrCreateByUserId,
};

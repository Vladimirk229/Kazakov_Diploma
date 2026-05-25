const db = require("../config/db");

// Створити замовлення
const create = async (createdAt, totalPrice, userId, statusId) => {
  const query = `
    INSERT INTO orders (created_at, total_price, user_id, status_id)
    VALUES ($1, $2, $3, $4)
    RETURNING id, created_at, total_price, user_id, status_id
  `;
  const values = [
    createdAt,
    Number(totalPrice),
    Number(userId),
    Number(statusId),
  ];
  const result = await db.query(query, values);
  return result.rows[0];
};

// Отримати замовлення за id
const findById = async (id) => {
  const query = `
    SELECT id, created_at, total_price, user_id, status_id
    FROM orders
    WHERE id = $1
  `;
  const result = await db.query(query, [Number(id)]);
  return result.rows[0];
};

// Отримати всі замовлення користувача
const findByUserId = async (userId) => {
  const query = `
    SELECT id, created_at, total_price, user_id, status_id
    FROM orders
    WHERE user_id = $1
    ORDER BY created_at DESC
  `;
  const result = await db.query(query, [Number(userId)]);
  return result.rows;
};

// Отримати всі замовлення (для адміністратора)
const findAll = async () => {
  const query = `
    SELECT id, created_at, total_price, user_id, status_id
    FROM orders
    ORDER BY created_at DESC
  `;
  const result = await db.query(query);
  return result.rows;
};

// Оновити статус замовлення
const updateStatusById = async (id, statusId) => {
  const query = `
    UPDATE orders
    SET status_id = $1
    WHERE id = $2
    RETURNING id, created_at, total_price, user_id, status_id
  `;
  const result = await db.query(query, [Number(statusId), Number(id)]);
  return result.rows[0];
};

module.exports = {
  create,
  findById,
  findByUserId,
  findAll,
  updateStatusById,
};

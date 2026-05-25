const db = require("../config/db");

// Отримати статус замовлення за назвою
const findByName = async (name) => {
  const query = `
    SELECT id, name
    FROM order_status
    WHERE name = $1
  `;
  const result = await db.query(query, [name]);
  return result.rows[0];
};

// Отримати статус замовлення за id
const findById = async (id) => {
  const query = `
    SELECT id, name
    FROM order_status
    WHERE id = $1
  `;
  const result = await db.query(query, [Number(id)]);
  return result.rows[0];
};

// Отримати всі статуси замовлень
const findAll = async () => {
  const query = `
    SELECT id, name
    FROM order_status
    ORDER BY id ASC
  `;
  const result = await db.query(query);
  return result.rows;
};

module.exports = {
  findByName,
  findById,
  findAll,
};

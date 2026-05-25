const db = require("../config/db");

// Створення нового користувача
const createUser = async (email, passwordHash, name, role = "user") => {
  const query = `
    INSERT INTO users (email, password, name, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id, email, name, role
  `;

  const values = [email, passwordHash, name, role];
  const result = await db.query(query, values);

  return result.rows[0];
};

// Пошук користувача за email
const findByEmail = async (email) => {
  const query = `
    SELECT id, email, password, name, role
    FROM users
    WHERE email = $1
  `;

  const result = await db.query(query, [email]);
  return result.rows[0];
};

// Пошук користувача за id
const findById = async (id) => {
  const query = `
    SELECT id, email, name, role
    FROM users
    WHERE id = $1
  `;

  const result = await db.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  createUser,
  findByEmail,
  findById,
};

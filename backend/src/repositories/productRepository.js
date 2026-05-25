const db = require("../config/db");

// Отримати список товарів з фільтрами
const findAll = async (filters = {}) => {
  const { q, category, minPrice, maxPrice } = filters;

  const conditions = [];
  const values = [];
  let idx = 1;

  if (q) {
    conditions.push(
      `(name ILIKE $${idx} OR description ILIKE $${idx})`
    );
    values.push(`%${q}%`);
    idx += 1;
  }

  if (category) {
    conditions.push(`category = $${idx}`);
    values.push(category);
    idx += 1;
  }

  if (minPrice !== undefined && minPrice !== null && minPrice !== "") {
    conditions.push(`price >= $${idx}`);
    values.push(Number(minPrice));
    idx += 1;
  }

  if (maxPrice !== undefined && maxPrice !== null && maxPrice !== "") {
    conditions.push(`price <= $${idx}`);
    values.push(Number(maxPrice));
    idx += 1;
  }

  const whereSql = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const query = `
    SELECT id, name, description, price, stock_quantity, category
    FROM products
    ${whereSql}
    ORDER BY id DESC
  `;

  const result = await db.query(query, values);
  return result.rows;
};

// Отримати товар за id
const findById = async (id) => {
  const query = `
    SELECT id, name, description, price, stock_quantity, category
    FROM products
    WHERE id = $1
  `;

  const result = await db.query(query, [id]);
  return result.rows[0];
};

// Створити товар
const create = async (data) => {
  const { name, description, price, stockQuantity, category } = data;

  const query = `
    INSERT INTO products (name, description, price, stock_quantity, category)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, name, description, price, stock_quantity, category
  `;

  const values = [
    name,
    description || null,
    Number(price),
    Number(stockQuantity),
    category,
  ];

  const result = await db.query(query, values);
  return result.rows[0];
};

// Оновити товар
const updateById = async (id, data) => {
  const { name, description, price, stockQuantity, category } = data;

  const query = `
    UPDATE products
    SET name = $1,
        description = $2,
        price = $3,
        stock_quantity = $4,
        category = $5
    WHERE id = $6
    RETURNING id, name, description, price, stock_quantity, category
  `;

  const values = [
    name,
    description || null,
    Number(price),
    Number(stockQuantity),
    category,
    Number(id),
  ];

  const result = await db.query(query, values);
  return result.rows[0];
};

// Видалити товар
const deleteById = async (id) => {
  const query = `
    DELETE FROM products
    WHERE id = $1
    RETURNING id
  `;

  const result = await db.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  findAll,
  findById,
  create,
  updateById,
  deleteById,
};

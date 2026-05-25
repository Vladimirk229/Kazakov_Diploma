const db = require("../config/db");

// Список позицій кошика
const findByCartId = async (cartId) => {
  const query = `
    SELECT
      ci.id,
      ci.cart_id,
      ci.product_id,
      ci.quantity,
      p.name,
      p.price,
      p.category
    FROM cart_items ci
    JOIN products p ON p.id = ci.product_id
    WHERE ci.cart_id = $1
    ORDER BY ci.id ASC
  `;
  const result = await db.query(query, [Number(cartId)]);
  return result.rows;
};

// Отримати позицію кошика по cartId + productId
const findByCartIdAndProductId = async (cartId, productId) => {
  const query = `
    SELECT id, cart_id, product_id, quantity
    FROM cart_items
    WHERE cart_id = $1 AND product_id = $2
  `;
  const result = await db.query(query, [Number(cartId), Number(productId)]);
  return result.rows[0];
};

// Додати позицію у кошик
const create = async (cartId, productId, quantity) => {
  const query = `
    INSERT INTO cart_items (cart_id, product_id, quantity)
    VALUES ($1, $2, $3)
    RETURNING id, cart_id, product_id, quantity
  `;
  const result = await db.query(query, [
    Number(cartId),
    Number(productId),
    Number(quantity),
  ]);
  return result.rows[0];
};

// Оновити кількість позиції
const updateQuantityById = async (id, quantity) => {
  const query = `
    UPDATE cart_items
    SET quantity = $1
    WHERE id = $2
    RETURNING id, cart_id, product_id, quantity
  `;
  const result = await db.query(query, [Number(quantity), Number(id)]);
  return result.rows[0];
};

// Видалити позицію з кошика
const deleteById = async (id) => {
  const query = `
    DELETE FROM cart_items
    WHERE id = $1
    RETURNING id
  `;
  const result = await db.query(query, [Number(id)]);
  return result.rows[0];
};

// Очистити кошик
const deleteByCartId = async (cartId) => {
  const query = `
    DELETE FROM cart_items
    WHERE cart_id = $1
  `;
  await db.query(query, [Number(cartId)]);
};

module.exports = {
  findByCartId,
  findByCartIdAndProductId,
  create,
  updateQuantityById,
  deleteById,
  deleteByCartId,
};

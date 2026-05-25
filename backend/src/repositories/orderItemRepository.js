const db = require("../config/db");

// Додати позицію до замовлення
const create = async (orderId, productId, quantity, priceAtOrder) => {
  const query = `
    INSERT INTO order_items (order_id, product_id, quantity, price_at_order)
    VALUES ($1, $2, $3, $4)
    RETURNING
      id,
      order_id,
      product_id,
      quantity,
      price_at_order
  `;

  const values = [
    Number(orderId),
    Number(productId),
    Number(quantity),
    Number(priceAtOrder),
  ];

  const result = await db.query(query, values);
  return result.rows[0];
};

// Отримати всі товари конкретного замовлення
const findByOrderId = async (orderId) => {
  const query = `
    SELECT
      oi.id,
      oi.order_id,
      oi.product_id,
      oi.quantity,
      oi.price_at_order,
      p.name,
      p.category
    FROM order_items oi
    JOIN products p ON p.id = oi.product_id
    WHERE oi.order_id = $1
    ORDER BY oi.id ASC
  `;

  const result = await db.query(query, [Number(orderId)]);
  return result.rows;
};

module.exports = {
  create,
  findByOrderId,
};
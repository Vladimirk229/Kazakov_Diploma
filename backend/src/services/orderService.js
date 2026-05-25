const orderRepository = require("../repositories/orderRepository");
const orderItemRepository = require("../repositories/orderItemRepository");
const orderStatusRepository = require("../repositories/orderStatusRepository");
const cartRepository = require("../repositories/cartRepository");
const cartItemRepository = require("../repositories/cartItemRepository");
const productRepository = require("../repositories/productRepository");

// Створити замовлення з кошика
const createOrder = async (userId) => {
  const cart = await cartRepository.findByUserId(userId);
  if (!cart) {
    const error = new Error("Кошик порожній");
    error.statusCode = 400;
    throw error;
  }

  const cartItems = await cartItemRepository.findByCartId(cart.id);
  if (!cartItems.length) {
    const error = new Error("Кошик порожній");
    error.statusCode = 400;
    throw error;
  }

  const status = await orderStatusRepository.findByName("New");
  if (!status) {
    const error = new Error("Статус замовлення не знайдено");
    error.statusCode = 500;
    throw error;
  }

  let totalPrice = 0;

  for (const item of cartItems) {
    const product = await productRepository.findById(item.product_id);
    if (!product) {
      const error = new Error("Товар не знайдено");
      error.statusCode = 404;
      throw error;
    }

    totalPrice += Number(product.price) * Number(item.quantity);
  }

  const order = await orderRepository.create(
    new Date(),
    totalPrice,
    userId,
    status.id
  );

  for (const item of cartItems) {
    const product = await productRepository.findById(item.product_id);

    await orderItemRepository.create(
      order.id,
      item.product_id,
      item.quantity,
      product.price
    );
  }

  await cartItemRepository.deleteByCartId(cart.id);

  const items = await orderItemRepository.findByOrderId(order.id);

  return { ...order, items };
};

// Отримати замовлення користувача
const getUserOrders = async (userId) => {
  const orders = await orderRepository.findByUserId(userId);

  const ordersWithItems = await Promise.all(
    orders.map(async (order) => {
      const items = await orderItemRepository.findByOrderId(order.id);
      return { ...order, items };
    })
  );

  return ordersWithItems;
};

// Отримати деталі замовлення
const getOrderById = async (userId, orderId) => {
  const order = await orderRepository.findById(orderId);
  if (!order || order.user_id !== Number(userId)) {
    const error = new Error("Замовлення не знайдено");
    error.statusCode = 404;
    throw error;
  }

  const items = await orderItemRepository.findByOrderId(order.id);
  return { ...order, items };
};

// Отримати всі замовлення (адмін)
const getAllOrders = async () => {
  const orders = await orderRepository.findAll();

  const ordersWithItems = await Promise.all(
    orders.map(async (order) => {
      const items = await orderItemRepository.findByOrderId(order.id);
      return { ...order, items };
    })
  );

  return ordersWithItems;
};

// Оновити статус замовлення (адмін)
const updateOrderStatus = async (orderId, statusName) => {
  const status = await orderStatusRepository.findByName(statusName);
  if (!status) {
    const error = new Error("Невірний статус замовлення");
    error.statusCode = 400;
    throw error;
  }

  const order = await orderRepository.updateStatusById(orderId, status.id);
  if (!order) {
    const error = new Error("Замовлення не знайдено");
    error.statusCode = 404;
    throw error;
  }

  const items = await orderItemRepository.findByOrderId(order.id);

  return { ...order, items };
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
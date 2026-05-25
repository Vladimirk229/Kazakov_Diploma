const orderService = require("../services/orderService");

// Створити замовлення з кошика
const createOrder = async (req, res, next) => {
  try {
    const order = await orderService.createOrder(req.user.id);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// Отримати всі замовлення поточного користувача
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getUserOrders(req.user.id);
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

// Отримати деталі замовлення
const getOrderById = async (req, res, next) => {
  try {
    const order = await orderService.getOrderById(
      req.user.id,
      req.params.id
    );
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

// Отримати всі замовлення (адмін)
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

// Оновити статус замовлення (адмін)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await orderService.updateOrderStatus(
      req.params.id,
      status
    );
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};

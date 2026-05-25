const cartService = require("../services/cartService");

// Отримати кошик користувача
const getCart = async (req, res, next) => {
  try {
    const cart = await cartService.getCart(req.user.id);
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

// Додати товар у кошик
const addItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const item = await cartService.addItem(
      req.user.id,
      productId,
      quantity
    );
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// Оновити кількість товару
const updateItemQuantity = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const item = await cartService.updateItemQuantity(
      req.user.id,
      req.params.itemId,
      quantity
    );
    res.status(200).json(item);
  } catch (error) {
    next(error);
  }
};

// Видалити товар з кошика
const removeItem = async (req, res, next) => {
  try {
    await cartService.removeItem(req.user.id, req.params.itemId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

// Очистити кошик
const clearCart = async (req, res, next) => {
  try {
    await cartService.clearCart(req.user.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addItem,
  updateItemQuantity,
  removeItem,
  clearCart,
};

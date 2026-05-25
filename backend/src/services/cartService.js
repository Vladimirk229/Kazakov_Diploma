const cartRepository = require("../repositories/cartRepository");
const cartItemRepository = require("../repositories/cartItemRepository");
const productRepository = require("../repositories/productRepository");

// Отримати кошик користувача з позиціями
const getCart = async (userId) => {
  const cart = await cartRepository.getOrCreateByUserId(userId);
  const items = await cartItemRepository.findByCartId(cart.id);
  return { cartId: cart.id, items };
};

// Додати товар у кошик
const addItem = async (userId, productId, quantity = 1) => {
  const cart = await cartRepository.getOrCreateByUserId(userId);

  const product = await productRepository.findById(productId);
  if (!product) {
    const error = new Error("Товар не знайдено");
    error.statusCode = 404;
    throw error;
  }

  const existingItem = await cartItemRepository.findByCartIdAndProductId(
    cart.id,
    productId
  );

  if (existingItem) {
    return cartItemRepository.updateQuantityById(
      existingItem.id,
      existingItem.quantity + Number(quantity)
    );
  }

  return cartItemRepository.create(cart.id, productId, Number(quantity));
};

// Змінити кількість товару у кошику
const updateItemQuantity = async (userId, itemId, quantity) => {
  const cart = await cartRepository.getOrCreateByUserId(userId);

  const item = await cartItemRepository.updateQuantityById(
    itemId,
    Number(quantity)
  );

  if (!item || item.cart_id !== cart.id) {
    const error = new Error("Позицію кошика не знайдено");
    error.statusCode = 404;
    throw error;
  }

  return item;
};

// Видалити позицію з кошика
const removeItem = async (userId, itemId) => {
  const cart = await cartRepository.getOrCreateByUserId(userId);
  const result = await cartItemRepository.deleteById(itemId);

  if (!result) {
    const error = new Error("Позицію кошика не знайдено");
    error.statusCode = 404;
    throw error;
  }

  return result;
};

// Очистити кошик
const clearCart = async (userId) => {
  const cart = await cartRepository.getOrCreateByUserId(userId);
  await cartItemRepository.deleteByCartId(cart.id);
};

module.exports = {
  getCart,
  addItem,
  updateItemQuantity,
  removeItem,
  clearCart,
};

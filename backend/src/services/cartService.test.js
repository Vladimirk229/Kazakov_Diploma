const cartRepository = require("../repositories/cartRepository");
const cartItemRepository = require("../repositories/cartItemRepository");
const productRepository = require("../repositories/productRepository");
const cartService = require("./cartService");

jest.mock("../repositories/cartRepository");
jest.mock("../repositories/cartItemRepository");
jest.mock("../repositories/productRepository");

describe("cartService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getCart", () => {
    test("повинен повертати кошик користувача з позиціями", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const items = [
        {
          id: 1,
          cart_id: 1,
          product_id: 2,
          quantity: 3,
          name: "Laptop",
          price: "1200.00",
          category: "Computers",
        },
      ];

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      cartItemRepository.findByCartId.mockResolvedValue(items);

      const result = await cartService.getCart(1);

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.findByCartId).toHaveBeenCalledWith(1);

      expect(result).toEqual({
        cartId: 1,
        items,
      });
    });
  });

  describe("addItem", () => {
    test("повинен створювати нову позицію кошика, якщо товар ще не додано", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const product = {
        id: 2,
        name: "Laptop",
        price: "1200.00",
      };

      const createdItem = {
        id: 1,
        cart_id: 1,
        product_id: 2,
        quantity: 2,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      productRepository.findById.mockResolvedValue(product);
      cartItemRepository.findByCartIdAndProductId.mockResolvedValue(undefined);
      cartItemRepository.create.mockResolvedValue(createdItem);

      const result = await cartService.addItem(1, 2, 2);

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(productRepository.findById).toHaveBeenCalledWith(2);
      expect(cartItemRepository.findByCartIdAndProductId).toHaveBeenCalledWith(
        1,
        2
      );
      expect(cartItemRepository.create).toHaveBeenCalledWith(1, 2, 2);

      expect(result).toEqual(createdItem);
    });

    test("повинен збільшувати кількість існуючої позиції кошика", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const product = {
        id: 2,
        name: "Laptop",
        price: "1200.00",
      };

      const existingItem = {
        id: 5,
        cart_id: 1,
        product_id: 2,
        quantity: 3,
      };

      const updatedItem = {
        id: 5,
        cart_id: 1,
        product_id: 2,
        quantity: 5,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      productRepository.findById.mockResolvedValue(product);
      cartItemRepository.findByCartIdAndProductId.mockResolvedValue(existingItem);
      cartItemRepository.updateQuantityById.mockResolvedValue(updatedItem);

      const result = await cartService.addItem(1, 2, 2);

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(productRepository.findById).toHaveBeenCalledWith(2);
      expect(cartItemRepository.findByCartIdAndProductId).toHaveBeenCalledWith(
        1,
        2
      );
      expect(cartItemRepository.updateQuantityById).toHaveBeenCalledWith(5, 5);
      expect(cartItemRepository.create).not.toHaveBeenCalled();

      expect(result).toEqual(updatedItem);
    });

    test("повинен викидати помилку, якщо товар не знайдено", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      productRepository.findById.mockResolvedValue(undefined);

      await expect(cartService.addItem(1, 999, 1)).rejects.toMatchObject({
        message: "Товар не знайдено",
        statusCode: 404,
      });

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(productRepository.findById).toHaveBeenCalledWith(999);
      expect(cartItemRepository.findByCartIdAndProductId).not.toHaveBeenCalled();
      expect(cartItemRepository.create).not.toHaveBeenCalled();
      expect(cartItemRepository.updateQuantityById).not.toHaveBeenCalled();
    });
  });

  describe("updateItemQuantity", () => {
    test("повинен оновлювати кількість позиції кошика", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const updatedItem = {
        id: 5,
        cart_id: 1,
        product_id: 2,
        quantity: 4,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      cartItemRepository.updateQuantityById.mockResolvedValue(updatedItem);

      const result = await cartService.updateItemQuantity(1, 5, 4);

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.updateQuantityById).toHaveBeenCalledWith(5, 4);

      expect(result).toEqual(updatedItem);
    });

    test("повинен викидати помилку, якщо позицію кошика не знайдено", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      cartItemRepository.updateQuantityById.mockResolvedValue(undefined);

      await expect(
        cartService.updateItemQuantity(1, 999, 4)
      ).rejects.toMatchObject({
        message: "Позицію кошика не знайдено",
        statusCode: 404,
      });

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.updateQuantityById).toHaveBeenCalledWith(999, 4);
    });

    test("повинен викидати помилку, якщо позиція не належить кошику користувача", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const updatedItem = {
        id: 5,
        cart_id: 2,
        product_id: 2,
        quantity: 4,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      cartItemRepository.updateQuantityById.mockResolvedValue(updatedItem);

      await expect(
        cartService.updateItemQuantity(1, 5, 4)
      ).rejects.toMatchObject({
        message: "Позицію кошика не знайдено",
        statusCode: 404,
      });

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.updateQuantityById).toHaveBeenCalledWith(5, 4);
    });
  });

  describe("removeItem", () => {
    test("повинен видаляти позицію з кошика", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      const deletedItem = {
        id: 5,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      cartItemRepository.deleteById.mockResolvedValue(deletedItem);

      const result = await cartService.removeItem(1, 5);

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.deleteById).toHaveBeenCalledWith(5);

      expect(result).toEqual(deletedItem);
    });

    test("повинен викидати помилку, якщо позицію для видалення не знайдено", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      cartItemRepository.deleteById.mockResolvedValue(undefined);

      await expect(cartService.removeItem(1, 999)).rejects.toMatchObject({
        message: "Позицію кошика не знайдено",
        statusCode: 404,
      });

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.deleteById).toHaveBeenCalledWith(999);
    });
  });

  describe("clearCart", () => {
    test("повинен очищати кошик користувача", async () => {
      const cart = {
        id: 1,
        user_id: 1,
      };

      cartRepository.getOrCreateByUserId.mockResolvedValue(cart);
      cartItemRepository.deleteByCartId.mockResolvedValue(undefined);

      const result = await cartService.clearCart(1);

      expect(cartRepository.getOrCreateByUserId).toHaveBeenCalledWith(1);
      expect(cartItemRepository.deleteByCartId).toHaveBeenCalledWith(1);

      expect(result).toBeUndefined();
    });
  });
});
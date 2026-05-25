const cartService = require("../services/cartService");
const cartController = require("./cartController");

jest.mock("../services/cartService");

describe("cartController", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {
      user: {
        id: 1,
      },
      params: {},
      body: {},
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      send: jest.fn(),
    };

    next = jest.fn();

    jest.clearAllMocks();
  });

  describe("getCart", () => {
    test("повинен викликати cartService.getCart і повертати статус 200", async () => {
      const cart = {
        cartId: 1,
        items: [
          {
            id: 1,
            cart_id: 1,
            product_id: 2,
            quantity: 3,
            name: "Laptop",
            price: "1200.00",
            category: "Computers",
          },
        ],
      };

      cartService.getCart.mockResolvedValue(cart);

      await cartController.getCart(req, res, next);

      expect(cartService.getCart).toHaveBeenCalledWith(1);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(cart);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо cartService.getCart повертає помилку", async () => {
      const error = new Error("Помилка отримання кошика");

      cartService.getCart.mockRejectedValue(error);

      await cartController.getCart(req, res, next);

      expect(cartService.getCart).toHaveBeenCalledWith(1);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("addItem", () => {
    test("повинен викликати cartService.addItem і повертати статус 201", async () => {
      req.body = {
        productId: 2,
        quantity: 3,
      };

      const item = {
        id: 1,
        cart_id: 1,
        product_id: 2,
        quantity: 3,
      };

      cartService.addItem.mockResolvedValue(item);

      await cartController.addItem(req, res, next);

      expect(cartService.addItem).toHaveBeenCalledWith(1, 2, 3);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(item);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо cartService.addItem повертає помилку", async () => {
      req.body = {
        productId: 999,
        quantity: 1,
      };

      const error = new Error("Товар не знайдено");

      cartService.addItem.mockRejectedValue(error);

      await cartController.addItem(req, res, next);

      expect(cartService.addItem).toHaveBeenCalledWith(1, 999, 1);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("updateItemQuantity", () => {
    test("повинен викликати cartService.updateItemQuantity і повертати статус 200", async () => {
      req.params.itemId = "5";
      req.body = {
        quantity: 4,
      };

      const item = {
        id: 5,
        cart_id: 1,
        product_id: 2,
        quantity: 4,
      };

      cartService.updateItemQuantity.mockResolvedValue(item);

      await cartController.updateItemQuantity(req, res, next);

      expect(cartService.updateItemQuantity).toHaveBeenCalledWith(1, "5", 4);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(item);
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо cartService.updateItemQuantity повертає помилку", async () => {
      req.params.itemId = "999";
      req.body = {
        quantity: 4,
      };

      const error = new Error("Позицію кошика не знайдено");

      cartService.updateItemQuantity.mockRejectedValue(error);

      await cartController.updateItemQuantity(req, res, next);

      expect(cartService.updateItemQuantity).toHaveBeenCalledWith(1, "999", 4);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("removeItem", () => {
    test("повинен викликати cartService.removeItem і повертати статус 204", async () => {
      req.params.itemId = "5";

      cartService.removeItem.mockResolvedValue({
        id: 5,
      });

      await cartController.removeItem(req, res, next);

      expect(cartService.removeItem).toHaveBeenCalledWith(1, "5");
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо cartService.removeItem повертає помилку", async () => {
      req.params.itemId = "999";

      const error = new Error("Позицію кошика не знайдено");

      cartService.removeItem.mockRejectedValue(error);

      await cartController.removeItem(req, res, next);

      expect(cartService.removeItem).toHaveBeenCalledWith(1, "999");
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.send).not.toHaveBeenCalled();
    });
  });

  describe("clearCart", () => {
    test("повинен викликати cartService.clearCart і повертати статус 204", async () => {
      cartService.clearCart.mockResolvedValue(undefined);

      await cartController.clearCart(req, res, next);

      expect(cartService.clearCart).toHaveBeenCalledWith(1);
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });

    test("повинен передати помилку в next, якщо cartService.clearCart повертає помилку", async () => {
      const error = new Error("Помилка очищення кошика");

      cartService.clearCart.mockRejectedValue(error);

      await cartController.clearCart(req, res, next);

      expect(cartService.clearCart).toHaveBeenCalledWith(1);
      expect(next).toHaveBeenCalledWith(error);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.send).not.toHaveBeenCalled();
    });
  });
});
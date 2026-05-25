const express = require("express");
const cartController = require("../controllers/cartController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

// Усі маршрути кошика доступні тільки авторизованому користувачу
router.use(authMiddleware);

// Отримати кошик
router.get("/", cartController.getCart);

// Додати товар у кошик
router.post("/items", cartController.addItem);

// Змінити кількість товару
router.put("/items/:itemId", cartController.updateItemQuantity);

// Видалити товар з кошика
router.delete("/items/:itemId", cartController.removeItem);

// Очистити кошик
router.delete("/", cartController.clearCart);

module.exports = router;

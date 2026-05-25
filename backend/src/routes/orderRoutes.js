const express = require("express");
const orderController = require("../controllers/orderController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const router = express.Router();

router.use(authMiddleware);

// Створити замовлення з кошика
router.post("/", orderController.createOrder);

// Отримати свої замовлення
router.get("/", orderController.getMyOrders);
router.get("/my", orderController.getMyOrders);

// Отримати всі замовлення (адмін)
router.get("/admin/all", roleMiddleware("admin"), orderController.getAllOrders);

// Оновити статус замовлення (адмін)
router.patch(
  "/admin/:id/status",
  roleMiddleware("admin"),
  orderController.updateOrderStatus
);

// Отримати деталі замовлення
router.get("/:id", orderController.getOrderById);

module.exports = router;
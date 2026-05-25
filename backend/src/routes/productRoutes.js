const express = require("express");
const productController = require("../controllers/productController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const router = express.Router();

// Отримати список товарів
router.get("/", productController.getAll);

// Отримати товар за id
router.get("/:id", productController.getById);

// Створення товару (тільки адміністратор)
router.post("/", authMiddleware, roleMiddleware("admin"), productController.create);

// Оновлення товару (тільки адміністратор)
router.put("/:id", authMiddleware, roleMiddleware("admin"), productController.update);

// Видалення товару (тільки адміністратор)
router.delete("/:id", authMiddleware, roleMiddleware("admin"), productController.remove);

module.exports = router;

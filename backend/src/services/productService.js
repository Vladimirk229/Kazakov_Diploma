const productRepository = require("../repositories/productRepository");

// Отримати список товарів з фільтрами
const getAllProducts = async (filters) => {
  return productRepository.findAll(filters);
};

// Отримати товар за id
const getProductById = async (id) => {
  const product = await productRepository.findById(id);
  if (!product) {
    const error = new Error("Товар не знайдено");
    error.statusCode = 404;
    throw error;
  }
  return product;
};

// Створити новий товар
const createProduct = async (data) => {
  return productRepository.create(data);
};

// Оновити товар
const updateProduct = async (id, data) => {
  const product = await productRepository.updateById(id, data);
  if (!product) {
    const error = new Error("Товар не знайдено");
    error.statusCode = 404;
    throw error;
  }
  return product;
};

// Видалити товар
const deleteProduct = async (id) => {
  const product = await productRepository.deleteById(id);
  if (!product) {
    const error = new Error("Товар не знайдено");
    error.statusCode = 404;
    throw error;
  }
  return product;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

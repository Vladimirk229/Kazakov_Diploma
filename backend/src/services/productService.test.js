const productRepository = require("../repositories/productRepository");
const productService = require("./productService");

jest.mock("../repositories/productRepository");

describe("productService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getAllProducts", () => {
    test("повинен повертати список товарів з урахуванням фільтрів", async () => {
      const filters = {
        q: "laptop",
        category: "Computers",
      };

      const products = [
        {
          id: 1,
          name: "Laptop",
          description: "Gaming laptop",
          price: "1200.00",
          stock_quantity: 5,
          category: "Computers",
        },
      ];

      productRepository.findAll.mockResolvedValue(products);

      const result = await productService.getAllProducts(filters);

      expect(productRepository.findAll).toHaveBeenCalledWith(filters);
      expect(result).toEqual(products);
    });
  });

  describe("getProductById", () => {
    test("повинен повертати товар за існуючим id", async () => {
      const product = {
        id: 1,
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200.00",
        stock_quantity: 5,
        category: "Computers",
      };

      productRepository.findById.mockResolvedValue(product);

      const result = await productService.getProductById(1);

      expect(productRepository.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(product);
    });

    test("повинен викидати помилку, якщо товар за id не знайдено", async () => {
      productRepository.findById.mockResolvedValue(undefined);

      await expect(productService.getProductById(999)).rejects.toMatchObject({
        message: "Товар не знайдено",
        statusCode: 404,
      });

      expect(productRepository.findById).toHaveBeenCalledWith(999);
    });
  });

  describe("createProduct", () => {
    test("повинен створювати новий товар", async () => {
      const data = {
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200",
        stockQuantity: "5",
        category: "Computers",
      };

      const createdProduct = {
        id: 1,
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200.00",
        stock_quantity: 5,
        category: "Computers",
      };

      productRepository.create.mockResolvedValue(createdProduct);

      const result = await productService.createProduct(data);

      expect(productRepository.create).toHaveBeenCalledWith(data);
      expect(result).toEqual(createdProduct);
    });
  });

  describe("updateProduct", () => {
    test("повинен оновлювати товар за існуючим id", async () => {
      const data = {
        name: "Updated Laptop",
        description: "Updated description",
        price: "1300",
        stockQuantity: "7",
        category: "Computers",
      };

      const updatedProduct = {
        id: 1,
        name: "Updated Laptop",
        description: "Updated description",
        price: "1300.00",
        stock_quantity: 7,
        category: "Computers",
      };

      productRepository.updateById.mockResolvedValue(updatedProduct);

      const result = await productService.updateProduct(1, data);

      expect(productRepository.updateById).toHaveBeenCalledWith(1, data);
      expect(result).toEqual(updatedProduct);
    });

    test("повинен викидати помилку, якщо товар для оновлення не знайдено", async () => {
      const data = {
        name: "Updated Laptop",
        description: "Updated description",
        price: "1300",
        stockQuantity: "7",
        category: "Computers",
      };

      productRepository.updateById.mockResolvedValue(undefined);

      await expect(productService.updateProduct(999, data)).rejects.toMatchObject({
        message: "Товар не знайдено",
        statusCode: 404,
      });

      expect(productRepository.updateById).toHaveBeenCalledWith(999, data);
    });
  });

  describe("deleteProduct", () => {
    test("повинен видаляти товар за існуючим id", async () => {
      const deletedProduct = {
        id: 1,
      };

      productRepository.deleteById.mockResolvedValue(deletedProduct);

      const result = await productService.deleteProduct(1);

      expect(productRepository.deleteById).toHaveBeenCalledWith(1);
      expect(result).toEqual(deletedProduct);
    });

    test("повинен викидати помилку, якщо товар для видалення не знайдено", async () => {
      productRepository.deleteById.mockResolvedValue(undefined);

      await expect(productService.deleteProduct(999)).rejects.toMatchObject({
        message: "Товар не знайдено",
        statusCode: 404,
      });

      expect(productRepository.deleteById).toHaveBeenCalledWith(999);
    });
  });
});
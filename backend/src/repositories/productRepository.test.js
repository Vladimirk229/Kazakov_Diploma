const db = require("../config/db");
const productRepository = require("./productRepository");

jest.mock("../config/db");

describe("productRepository", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("findAll", () => {
    test("повинен повертати всі товари без фільтрів", async () => {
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

      db.query.mockResolvedValue({
        rows: products,
      });

      const result = await productRepository.findAll({});

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("SELECT id, name, description, price, stock_quantity, category"),
        []
      );
      expect(result).toEqual(products);
    });

    test("повинен додавати фільтр пошуку q", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      await productRepository.findAll({
        q: "laptop",
      });

      const query = db.query.mock.calls[0][0];
      const values = db.query.mock.calls[0][1];

      expect(query).toContain("name ILIKE $1 OR description ILIKE $1");
      expect(values).toEqual(["%laptop%"]);
    });

    test("повинен додавати фільтр category", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      await productRepository.findAll({
        category: "Computers",
      });

      const query = db.query.mock.calls[0][0];
      const values = db.query.mock.calls[0][1];

      expect(query).toContain("category = $1");
      expect(values).toEqual(["Computers"]);
    });

    test("повинен додавати фільтр minPrice", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      await productRepository.findAll({
        minPrice: "500",
      });

      const query = db.query.mock.calls[0][0];
      const values = db.query.mock.calls[0][1];

      expect(query).toContain("price >= $1");
      expect(values).toEqual([500]);
    });

    test("повинен додавати фільтр maxPrice", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      await productRepository.findAll({
        maxPrice: "1500",
      });

      const query = db.query.mock.calls[0][0];
      const values = db.query.mock.calls[0][1];

      expect(query).toContain("price <= $1");
      expect(values).toEqual([1500]);
    });

    test("повинен додавати всі фільтри одночасно", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      await productRepository.findAll({
        q: "laptop",
        category: "Computers",
        minPrice: "500",
        maxPrice: "1500",
      });

      const query = db.query.mock.calls[0][0];
      const values = db.query.mock.calls[0][1];

      expect(query).toContain("name ILIKE $1 OR description ILIKE $1");
      expect(query).toContain("category = $2");
      expect(query).toContain("price >= $3");
      expect(query).toContain("price <= $4");
      expect(values).toEqual(["%laptop%", "Computers", 500, 1500]);
    });
  });

  describe("findById", () => {
    test("повинен повертати товар за існуючим id", async () => {
      const product = {
        id: 1,
        name: "Laptop",
        description: "Gaming laptop",
        price: "1200.00",
        stock_quantity: 5,
        category: "Computers",
      };

      db.query.mockResolvedValue({
        rows: [product],
      });

      const result = await productRepository.findById(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE id = $1"),
        [1]
      );
      expect(result).toEqual(product);
    });

    test("повинен повертати undefined, якщо товар за id не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await productRepository.findById(999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE id = $1"),
        [999]
      );
      expect(result).toBeUndefined();
    });
  });

  describe("create", () => {
    test("повинен створювати товар з усіма полями", async () => {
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

      db.query.mockResolvedValue({
        rows: [createdProduct],
      });

      const result = await productRepository.create(data);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO products"),
        ["Laptop", "Gaming laptop", 1200, 5, "Computers"]
      );
      expect(result).toEqual(createdProduct);
    });

    test("повинен створювати товар з description = null, якщо опис не передано", async () => {
      const data = {
        name: "Mouse",
        price: "50",
        stockQuantity: "10",
        category: "Accessories",
      };

      const createdProduct = {
        id: 2,
        name: "Mouse",
        description: null,
        price: "50.00",
        stock_quantity: 10,
        category: "Accessories",
      };

      db.query.mockResolvedValue({
        rows: [createdProduct],
      });

      const result = await productRepository.create(data);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO products"),
        ["Mouse", null, 50, 10, "Accessories"]
      );
      expect(result).toEqual(createdProduct);
    });
  });

  describe("updateById", () => {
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

      db.query.mockResolvedValue({
        rows: [updatedProduct],
      });

      const result = await productRepository.updateById(1, data);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE products"),
        ["Updated Laptop", "Updated description", 1300, 7, "Computers", 1]
      );
      expect(result).toEqual(updatedProduct);
    });

    test("повинен повертати undefined, якщо товар для оновлення не знайдено", async () => {
      const data = {
        name: "Updated Laptop",
        description: "Updated description",
        price: "1300",
        stockQuantity: "7",
        category: "Computers",
      };

      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await productRepository.updateById(999, data);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE products"),
        ["Updated Laptop", "Updated description", 1300, 7, "Computers", 999]
      );
      expect(result).toBeUndefined();
    });
  });

  describe("deleteById", () => {
    test("повинен видаляти товар за існуючим id", async () => {
      const deletedProduct = {
        id: 1,
      };

      db.query.mockResolvedValue({
        rows: [deletedProduct],
      });

      const result = await productRepository.deleteById(1);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("DELETE FROM products"),
        [1]
      );
      expect(result).toEqual(deletedProduct);
    });

    test("повинен повертати undefined, якщо товар для видалення не знайдено", async () => {
      db.query.mockResolvedValue({
        rows: [],
      });

      const result = await productRepository.deleteById(999);

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining("DELETE FROM products"),
        [999]
      );
      expect(result).toBeUndefined();
    });
  });
});
const jwt = require("jsonwebtoken");
const { generateToken, verifyToken } = require("./token");

jest.mock("jsonwebtoken");

jest.mock("../config/env", () => ({
  jwt: {
    secret: "test_secret",
    expiresIn: "1h",
  },
}));

describe("token utils", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("generateToken", () => {
    test("повинен генерувати JWT-токен", () => {
      const payload = {
        id: 1,
        role: "user",
      };

      jwt.sign.mockReturnValue("test_token");

      const result = generateToken(payload);

      expect(jwt.sign).toHaveBeenCalledWith(payload, "test_secret", {
        expiresIn: "1h",
      });

      expect(result).toBe("test_token");
    });
  });

  describe("verifyToken", () => {
    test("повинен повертати payload, якщо токен коректний", () => {
      const payload = {
        id: 1,
        role: "user",
      };

      jwt.verify.mockReturnValue(payload);

      const result = verifyToken("valid_token");

      expect(jwt.verify).toHaveBeenCalledWith("valid_token", "test_secret");
      expect(result).toEqual(payload);
    });

    test("повинен викидати помилку, якщо токен некоректний", () => {
      jwt.verify.mockImplementation(() => {
        throw new Error("invalid token");
      });

      expect(() => verifyToken("invalid_token")).toThrow("invalid token");

      expect(jwt.verify).toHaveBeenCalledWith("invalid_token", "test_secret");
    });
  });
});
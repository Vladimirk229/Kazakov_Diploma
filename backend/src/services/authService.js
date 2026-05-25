const userRepository = require("../repositories/userRepository");
const { hashPassword, verifyPassword } = require("../utils/password");
const { generateToken } = require("../utils/token");

// Реєстрація нового користувача
const register = async (email, password, name) => {
  const existingUser = await userRepository.findByEmail(email);
  if (existingUser) {
    const error = new Error("Користувач з таким email вже існує");
    error.statusCode = 400;
    throw error;
  }

  const passwordHash = await hashPassword(password);
  const user = await userRepository.createUser(email, passwordHash, name);

  return user;
};

// Вхід користувача
const login = async (email, password) => {
  const user = await userRepository.findByEmail(email);
  if (!user) {
    const error = new Error("Невірний email або пароль");
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await verifyPassword(password, user.password);
  if (!isPasswordValid) {
    const error = new Error("Невірний email або пароль");
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken({
    id: user.id,
    role: user.role,
  });

  return {
    token,
  };
};

module.exports = {
  register,
  login,
};

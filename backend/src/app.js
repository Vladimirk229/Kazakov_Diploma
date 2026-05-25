const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.use("/api", routes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Маршрут не знайдено" });
});

app.use((err, req, res, next) => {
  console.error(err);

  const status = err.statusCode || err.status || 500;
  res.status(status).json({
    error: err.message || "Внутрішня помилка сервера",
  });
});

module.exports = app;
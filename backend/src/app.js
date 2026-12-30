import express from "express";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Backend is running",
  });
});

app.get("/api/info", (req, res) => {
  res.json({
    name: "DataFlow",
    version: "1.0.0",
    author: "Alex",
    active: true,
  });
});

export default app;

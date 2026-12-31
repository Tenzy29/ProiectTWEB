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

app.get("/api/imports/:id",(req,res)=>{
    res.json({
    "id": req.params.id,
    "status": "PROCESSING",
    "progress": 45
    });
});

export default app;

import express from "express";
import cors from "cors";
import config from "./src/config/app.config.js";
import apiRoutes from "./src/routes/index.js";
import errorHandler from "./src/middlewares/errorHandler.js";

const app = express();

app.use(cors({
  origin: config.frontendUrl
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Mini Project 2 REST API is running."
  });
});

app.use("/api", apiRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan."
  });
});

app.use(errorHandler);

export default app;
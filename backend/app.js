import express from "express";
import cors from "cors";

import config from "./src/config/app.config.js";
import apiRoutes from "./src/routes/index.js";
import errorHandler from "./src/middlewares/errorHandler.js";
import { UPLOAD_DIR } from "./src/config/multer.js";

const app = express();

app.use(cors({
  origin: config.frontendUrl
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static serving untuk gambar upload.
app.use("/uploads", express.static(UPLOAD_DIR, {
  dotfiles: "deny",
  index: false
}));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Mini Project 3 REST API is running."
  });
});

app.use("/api", apiRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan."
  });
});

// Error handler harus berada setelah routes.
app.use(errorHandler);

export default app;
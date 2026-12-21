import { Router } from "express";
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} from "../controllers/categoryController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import { validateId } from "../middlewares/validator.js";

const router = Router();

router.get("/", getAllCategories);
router.get("/:id", validateId, getCategoryById);

router.post("/", authMiddleware, createCategory);
router.put("/:id", authMiddleware, validateId, updateCategory);
router.delete("/:id", authMiddleware, validateId, deleteCategory);

export default router;
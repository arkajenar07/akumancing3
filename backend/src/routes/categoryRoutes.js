import { Router } from "express";
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} from "../controllers/categoryController.js";
import { validateId } from "../middlewares/validator.js";

const router = Router();

router.get("/", getAllCategories);
router.get("/:id", validateId, getCategoryById);
router.post("/", createCategory);
router.put("/:id", validateId, updateCategory);
router.delete("/:id", validateId, deleteCategory);

export default router;
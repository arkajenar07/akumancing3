import { Router } from "express";
import {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
} from "../controllers/itemController.js";
import { validateId } from "../middlewares/validator.js";

const router = Router();

router.get("/", getAllItems);
router.get("/:id", validateId, getItemById);
router.post("/", createItem);
router.put("/:id", validateId, updateItem);
router.delete("/:id", validateId, deleteItem);

export default router;
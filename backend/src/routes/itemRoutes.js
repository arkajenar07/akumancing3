import { Router } from "express";
import {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
} from "../controllers/itemController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import itemOwnership from "../middlewares/itemOwnership.js";
import upload from "../middlewares/upload.js";
import { validateId } from "../middlewares/validator.js";

const router = Router();

// Semua route Item mewajibkan login.
router.use(authMiddleware);

router.get("/", getAllItems);

router.get(
  "/:id",
  validateId,
  itemOwnership,
  getItemById
);

router.post(
  "/",
  upload.single("image"),
  createItem
);

router.put(
  "/:id",
  validateId,
  itemOwnership,
  upload.single("image"),
  updateItem
);

router.delete(
  "/:id",
  validateId,
  itemOwnership,
  deleteItem
);

export default router;
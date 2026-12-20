import prisma from "../utils/prismaClient.js";
import asyncHandler from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

function validateItemInput(body) {
  const { name, price, stock, categoryId } = body;

  if (typeof name !== "string" || !name.trim()) {
    throw new AppError("Nama item wajib diisi.", 400);
  }

  const parsedPrice = Number(price);
  const parsedStock = Number(stock);
  const parsedCategoryId = Number(categoryId);

  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    throw new AppError("Harga harus berupa angka >= 0.", 400);
  }

  if (!Number.isInteger(parsedStock) || parsedStock < 0) {
    throw new AppError("Stock harus berupa bilangan bulat >= 0.", 400);
  }

  if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
    throw new AppError("categoryId harus berupa ID positif.", 400);
  }

  return {
    name: name.trim(),
    description: typeof body.description === "string"
      ? body.description.trim() || null
      : null,
    price: parsedPrice.toFixed(2),
    stock: parsedStock,
    categoryId: parsedCategoryId
  };
}

export const getAllItems = asyncHandler(async (req, res) => {
  const items = await prisma.item.findMany({
    include: { category: true },
    orderBy: { id: "asc" }
  });

  res.status(200).json({ success: true, data: items });
});

export const getItemById = asyncHandler(async (req, res) => {
  const item = await prisma.item.findUnique({
    where: { id: req.validatedId },
    include: { category: true }
  });

  if (!item) {
    throw new AppError("Item tidak ditemukan.", 404);
  }

  res.status(200).json({ success: true, data: item });
});

export const createItem = asyncHandler(async (req, res) => {
  const data = validateItemInput(req.body);

  const item = await prisma.item.create({
    data,
    include: { category: true }
  });

  res.status(201).json({
    success: true,
    message: "Item berhasil dibuat.",
    data: item
  });
});

export const updateItem = asyncHandler(async (req, res) => {
  const data = validateItemInput(req.body);

  const item = await prisma.item.update({
    where: { id: req.validatedId },
    data,
    include: { category: true }
  });

  res.status(200).json({
    success: true,
    message: "Item berhasil diperbarui.",
    data: item
  });
});

export const deleteItem = asyncHandler(async (req, res) => {
  await prisma.item.delete({
    where: { id: req.validatedId }
  });

  res.status(204).send();
});
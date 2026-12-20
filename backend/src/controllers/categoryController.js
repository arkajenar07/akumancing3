import prisma from "../utils/prismaClient.js";
import asyncHandler from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

export const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await prisma.category.findMany({
    include: { items: true },
    orderBy: { id: "asc" }
  });

  res.status(200).json({ success: true, data: categories });
});

export const getCategoryById = asyncHandler(async (req, res) => {
  const category = await prisma.category.findUnique({
    where: { id: req.validatedId },
    include: { items: true }
  });

  if (!category) {
    throw new AppError("Category tidak ditemukan.", 404);
  }

  res.status(200).json({ success: true, data: category });
});

export const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  if (typeof name !== "string" || !name.trim()) {
    throw new AppError("Nama kategori wajib diisi.", 400);
  }

  const category = await prisma.category.create({
    data: {
      name: name.trim(),
      description: typeof description === "string"
        ? description.trim() || null
        : null
    }
  });

  res.status(201).json({
    success: true,
    message: "Category berhasil dibuat.",
    data: category
  });
});

export const updateCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  if (typeof name !== "string" || !name.trim()) {
    throw new AppError("Nama kategori wajib diisi.", 400);
  }

  const category = await prisma.category.update({
    where: { id: req.validatedId },
    data: {
      name: name.trim(),
      description: typeof description === "string"
        ? description.trim() || null
        : null
    }
  });

  res.status(200).json({
    success: true,
    message: "Category berhasil diperbarui.",
    data: category
  });
});

export const deleteCategory = asyncHandler(async (req, res) => {
  await prisma.category.delete({
    where: { id: req.validatedId }
  });

  res.status(204).send();
});
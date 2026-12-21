import prisma from "../utils/prismaClient.js";
import asyncHandler from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";
import { deleteUploadedImage } from "../config/multer.js";

function parseItemInput(body) {
  const { name, price, stock, categoryId, description } = body;

  if (typeof name !== "string" || !name.trim()) {
    throw new AppError("Nama item wajib diisi.", 400);
  }

  const parsedPrice = Number(price);
  const parsedStock = Number(stock);
  const parsedCategoryId = Number(categoryId);

  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    throw new AppError("Harga harus angka dan tidak boleh negatif.", 400);
  }

  if (!Number.isInteger(parsedStock) || parsedStock < 0) {
    throw new AppError("Stock harus integer dan tidak boleh negatif.", 400);
  }

  if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
    throw new AppError("categoryId harus berupa ID positif.", 400);
  }

  return {
    name: name.trim(),
    description: typeof description === "string"
      ? description.trim() || null
      : null,
    price: parsedPrice.toFixed(2),
    stock: parsedStock,
    categoryId: parsedCategoryId
  };
}

async function cleanupNewUpload(file) {
  if (!file) return;

  try {
    await deleteUploadedImage(`/uploads/${file.filename}`);
  } catch (error) {
    console.error("Failed to cleanup new upload:", error.message);
  }
}

async function cleanupOldUpload(publicPath) {
  if (!publicPath) return;

  try {
    await deleteUploadedImage(publicPath);
  } catch (error) {
    console.error("Failed to cleanup old image:", error.message);
  }
}

export const getAllItems = asyncHandler(async (req, res) => {
  const items = await prisma.item.findMany({
    where: { userId: req.user.id },
    include: { category: true },
    orderBy: { id: "desc" }
  });

  res.status(200).json({
    success: true,
    data: items
  });
});

export const getItemById = asyncHandler(async (req, res) => {
  const item = await prisma.item.findFirst({
    where: {
      id: req.validatedId,
      userId: req.user.id
    },
    include: { category: true }
  });

  if (!item) {
    throw new AppError("Item tidak ditemukan.", 404);
  }

  res.status(200).json({
    success: true,
    data: item
  });
});

export const createItem = asyncHandler(async (req, res) => {
  try {
    const data = parseItemInput(req.body);

    const item = await prisma.item.create({
      data: {
        ...data,
        userId: req.user.id,
        imagePath: req.file ? `/uploads/${req.file.filename}` : null
      },
      include: { category: true }
    });

    return res.status(201).json({
      success: true,
      message: "Item berhasil dibuat.",
      data: item
    });
  } catch (error) {
    // Validasi/query gagal: hapus file yang baru ditulis Multer.
    await cleanupNewUpload(req.file);
    throw error;
  }
});

export const updateItem = asyncHandler(async (req, res) => {
  const oldImagePath = req.ownedItem.imagePath;
  const newImagePath = req.file
    ? `/uploads/${req.file.filename}`
    : undefined;

  let updatedItem;

  try {
    const data = parseItemInput(req.body);

    updatedItem = await prisma.item.update({
      where: { id: req.validatedId },
      data: {
        ...data,
        ...(newImagePath ? { imagePath: newImagePath } : {})
      },
      include: { category: true }
    });
  } catch (error) {
    // Query gagal: hapus file baru agar tidak menjadi file yatim.
    await cleanupNewUpload(req.file);
    throw error;
  }

  // Query berhasil: file lama baru boleh dihapus.
  if (newImagePath && oldImagePath) {
    await cleanupOldUpload(oldImagePath);
  }

  res.status(200).json({
    success: true,
    message: "Item berhasil diperbarui.",
    data: updatedItem
  });
});

export const deleteItem = asyncHandler(async (req, res) => {
  const oldImagePath = req.ownedItem.imagePath;

  await prisma.item.delete({
    where: { id: req.validatedId }
  });

  // Database berhasil menghapus Item; sekarang bersihkan file terkait.
  await cleanupOldUpload(oldImagePath);

  res.status(204).send();
});
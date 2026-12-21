import prisma from "../utils/prismaClient.js";
import asyncHandler from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

const itemOwnership = asyncHandler(async (req, res, next) => {
  const item = await prisma.item.findUnique({
    where: { id: req.validatedId },
    select: {
      id: true,
      userId: true,
      imagePath: true
    }
  });

  if (!item) {
    throw new AppError("Item tidak ditemukan.", 404);
  }

  if (item.userId !== req.user.id) {
    throw new AppError("Kamu tidak memiliki akses ke item ini.", 403);
  }

  req.ownedItem = item;
  next();
});

export default itemOwnership;
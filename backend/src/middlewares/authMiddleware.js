import jwt from "jsonwebtoken";
import prisma from "../utils/prismaClient.js";
import asyncHandler from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

const authMiddleware = asyncHandler(async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    throw new AppError("Authorization token tidak ditemukan.", 401);
  }

  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new AppError("Format Authorization harus Bearer <token>.", 401);
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET belum dikonfigurasi.");
  }

  let decoded;

  try {
    decoded = jwt.verify(token, secret, {
      algorithms: ["HS256"]
    });
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new AppError("Token sudah kedaluwarsa. Silakan login kembali.", 401);
    }

    if (error.name === "JsonWebTokenError") {
      throw new AppError("Token tidak valid.", 401);
    }

    throw new AppError("Token tidak dapat diverifikasi.", 401);
  }

  const userId = Number(decoded.sub);

  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError("Payload token tidak valid.", 401);
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true }
  });

  if (!user) {
    throw new AppError("Akun untuk token ini tidak ditemukan.", 401);
  }

  req.user = user;
  next();
});

export default authMiddleware;
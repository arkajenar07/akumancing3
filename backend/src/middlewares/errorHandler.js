import { Prisma } from "../../generated/prisma/client.ts";

export default function errorHandler(err, req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Data dengan nilai unik tersebut sudah tersedia."
      });
    }

    if (err.code === "P2003") {
      return res.status(400).json({
        success: false,
        message: "Relasi tidak valid atau masih digunakan."
      });
    }

    if (err.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Data tidak ditemukan."
      });
    }
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500
      ? "Terjadi kesalahan pada server."
      : err.message
  });
}
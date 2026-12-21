import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../utils/prismaClient.js";
import asyncHandler from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";
import { sendWelcomeEmail } from "../config/mailer.js";

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function validateCredentials(email, password) {
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new AppError("Format email tidak valid.", 400);
  }

  if (typeof password !== "string") {
    throw new AppError("Password wajib diisi.", 400);
  }

  const passwordBytes = Buffer.byteLength(password, "utf8");

  if (password.length < 8 || passwordBytes > 72) {
    throw new AppError(
      "Password harus minimal 8 karakter dan maksimal 72 byte.",
      400
    );
  }
}

function createToken(user) {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET belum dikonfigurasi dengan benar.");
  }

  return jwt.sign(
    {},
    secret,
    {
      subject: String(user.id),
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
      algorithm: "HS256"
    }
  );
}

export const register = asyncHandler(async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const { password } = req.body;

  validateCredentials(email, password);

  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new AppError("Email sudah terdaftar.", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: { email, passwordHash },
    select: {
      id: true,
      email: true,
      createdAt: true
    }
  });

  // Email bersifat best-effort: akun tetap berhasil dibuat jika SMTP gagal.
  try {
    await sendWelcomeEmail(user.email);
  } catch (emailError) {
    console.error("Welcome email failed:", emailError.message);
  }

  res.status(201).json({
    success: true,
    message: "Registrasi berhasil. Selamat datang!",
    data: { user }
  });
});

export const login = asyncHandler(async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const { password } = req.body;

  if (!email || typeof password !== "string" || !password) {
    throw new AppError("Email dan password wajib diisi.", 400);
  }

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new AppError("Email atau password salah.", 401);
  }

  const passwordMatch = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatch) {
    throw new AppError("Email atau password salah.", 401);
  }

  const token = createToken(user);

  res.status(200).json({
    success: true,
    message: "Login berhasil.",
    data: {
      token,
      tokenType: "Bearer",
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
      user: {
        id: user.id,
        email: user.email
      }
    }
  });
});
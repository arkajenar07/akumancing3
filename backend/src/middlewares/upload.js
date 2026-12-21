import multer from "multer";
import crypto from "node:crypto";
import { AppError } from "../utils/AppError.js";
import { UPLOAD_DIR } from "../config/multer.js";

const allowedMimeTypes = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp"
};

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, UPLOAD_DIR);
  },

  filename: (req, file, callback) => {
    const extension = allowedMimeTypes[file.mimetype];

    if (!extension) {
      return callback(
        new AppError("Format gambar harus JPG, PNG, atau WEBP.", 400)
      );
    }

    callback(null, `${crypto.randomUUID()}${extension}`);
  }
});

function fileFilter(req, file, callback) {
  if (!allowedMimeTypes[file.mimetype]) {
    return callback(
      new AppError("Format gambar harus JPG, PNG, atau WEBP.", 400)
    );
  }

  callback(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
    fields: 10,
    parts: 11
  }
});

export default upload;
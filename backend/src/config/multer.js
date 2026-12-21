import path from "node:path";
import { fileURLToPath } from "node:url";
import { mkdir, unlink } from "node:fs/promises";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

export const UPLOAD_DIR = path.resolve(
  currentDirectory,
  "../../uploads"
);

await mkdir(UPLOAD_DIR, { recursive: true });

export async function deleteUploadedImage(publicPath) {
  if (!publicPath || typeof publicPath !== "string") return;

  const prefix = "/uploads/";
  if (!publicPath.startsWith(prefix)) return;

  const filename = path.basename(publicPath);
  if (!filename || filename === "." || filename === "..") return;

  const absolutePath = path.resolve(UPLOAD_DIR, filename);

  if (path.dirname(absolutePath) !== UPLOAD_DIR) {
    throw new Error("Invalid upload path.");
  }

  try {
    await unlink(absolutePath);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}
import { AppError } from "../utils/AppError.js";

export function validateId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return next(new AppError("ID harus berupa bilangan bulat positif.", 400));
  }

  req.validatedId = id;
  next();
}
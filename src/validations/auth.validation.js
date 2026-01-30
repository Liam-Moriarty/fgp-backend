import { body } from "express-validator";
import { Admin } from "../models/admin-controller/admin.model.js";
import HttpError from "../utils/app.error.js";
import bcrypt from "bcryptjs";

export const loginValidator = [
  body("username")
    .notEmpty()
    .withMessage("username is required")
    .custom(async (value) => {
      const admin = await Admin.findOne({
        where: { username: value },
      });

      if (!admin) {
        throw new HttpError("username didn't exist", 404);
      }

      return true;
    }),
  body("password").notEmpty().withMessage("password is required"),
];

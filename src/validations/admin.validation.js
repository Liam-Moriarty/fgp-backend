import HttpError from "../utils/app.error.js";
import { body } from "express-validator";
import { Admin } from "../models/admin-controller/admin.model.js";

export const createAdminValidator = [
  body("username")
    .isString()
    .withMessage("username must be a string")
    .isLength({ min: 3, max: 20 })
    .withMessage("username must be between 3 and 20 characters long")
    .notEmpty()
    .withMessage("username is required")
    .custom(async (value) => {
      const existingUsername = await Admin.findOne({
        where: { username: value },
      });

      if (existingUsername) {
        throw new HttpError("username is already been used");
      }

      return true;
    }),
  body("first_name")
    .isString()
    .withMessage("first name must be a string")
    .notEmpty()
    .withMessage("first name is required"),
  body("last_name")
    .isString()
    .withMessage("last name must be a string")
    .notEmpty()
    .withMessage("last name is required"),
  body("email")
    .isString()
    .withMessage("email must be a string")
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format")
    .custom(async (value) => {
      const existingEmail = await Admin.findOne({ where: { email: value } });

      if (existingEmail) {
        throw new HttpError("Email is already registered");
      }

      return true;
    }),
  body("password")
    .isString()
    .withMessage("password must be a string")
    .isLength({ min: 4 })
    .withMessage("password should have minimum of 4 characters")
    .matches(/[A-Z]/)
    .withMessage("password must contain at least one uppercase letter")
    .matches(/[0-9]/)
    .withMessage("password must contain at least one number")
    .matches(/[^A-Za-z0-9]/)
    .withMessage("password must contain at least one special character")
    .notEmpty()
    .withMessage("password is required"),
  body("role")
    .notEmpty()
    .withMessage("role is required")
    .isIn(["admin", "author", "viewer"])
    .withMessage("role must be either admin, author or viewer"),
];

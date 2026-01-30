import HttpError from "../utils/app.error.js";
import { body } from "express-validator";
import { Admin } from "../models/admin-controller/admin.model.js";

export const createAnnouncementValidator = [
  body("admin_id")
    .isInt()
    .toInt()
    .withMessage("not valid value admin id should be integer")
    .custom(async (value) => {
      const admin = await Admin.findByPk(value);

      if (!admin) {
        throw new HttpError("admin didn't exist");
      }
    }),
  body("title")
    .isString()
    .withMessage("title name must be a string")
    .notEmpty()
    .withMessage("title is required"),
  body("description")
    .isString()
    .withMessage("description name must be a string")
    .notEmpty()
    .withMessage("description is required"),
  body("content")
    .isString()
    .withMessage("content name must be a string")
    .notEmpty()
    .withMessage("content is required"),
  body("slug")
    .isString()
    .withMessage("slug name must be a string")
    .notEmpty()
    .withMessage("slug is required"),
  body("featuredImg")
    .isString()
    .withMessage("featured image name must be a string"),
  body("contentImg")
    .isString()
    .withMessage("content image name must be a string"),
];

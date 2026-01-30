import express from "express";
import {
  createAdmin,
  loginAdmin,
} from "../controller/authentication/auth.controller.js";
import { loginValidator } from "../validations/auth.validation.js";
import { validateRequest } from "../middlewares/validates.request.js";
import { createAdminValidator } from "../validations/admin.validation.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.post("/login", loginValidator, validateRequest, loginAdmin);

router.post(
  "/create-admin",
  upload.single("profileUrl"),
  createAdminValidator,
  validateRequest,
  createAdmin,
);

export default router;

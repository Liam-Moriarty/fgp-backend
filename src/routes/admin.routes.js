import express from "express";

import {
  deleteAdmin,
  getAdmin,
  getAdmins,
} from "../controller/admin-controllers.js/admin.controller.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// routes to every admin and its validators

router.get("/get-admins", getAdmins);

router.get("/get-admin/:id", getAdmin);

router.delete("/delete-admin/:id", authorizeRoles("admin"), deleteAdmin);

export default router;

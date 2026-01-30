import express from "express";

import { validateRequest } from "../middlewares/validates.request.js";
import { createAnnouncementValidator } from "../validations/announcement.validation.js";
import {
  createAnnouncement,
  deleteAnnouncement,
  getAnnouncement,
  getAnnouncements,
} from "../controller/announcement-controllers/announcement.controller.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.post(
  "/create-announcement",
  authorizeRoles("admin", "author"),
  createAnnouncementValidator,
  validateRequest,
  createAnnouncement
);

router.get("/get-announcements", getAnnouncements);

router.get("/get-announcement/:id", getAnnouncement);

router.delete(
  "/delete-announcement/:id",
  authorizeRoles("admin", "author"),
  deleteAnnouncement
);

export default router;

import bcrypt from "bcryptjs";
import HttpError from "../../utils/app.error.js";
import { Admin } from "../../models/admin-controller/admin.model.js";
import { Announcement } from "../../models/announcement-model/announcement.model.js";

// delete single admin by id
export const deleteAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findByPk(id, {
      attributes: { exclude: ["password_hash"] },
    });

    if (!admin) {
      return next(new HttpError("can't find admin", 404));
    }

    await admin.destroy();

    return res.status(200).json({
      success: true,
      message: "admin deleted successfully",
      data: admin,
    });
  } catch (error) {
    return next(new HttpError("Server error", 500));
  }
};

// get all admins
export const getAdmins = async (req, res, next) => {
  try {
    const admins = await Admin.findAll({
      attributes: { exclude: ["password_hash"] },
      include: [
        {
          model: Announcement,
          as: "announcements",
          order: [["createdAt", "DESC"]],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({ success: true, data: admins });
  } catch (error) {
    return next(new HttpError("Server error", 500));
  }
};

// get single admin
export const getAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findByPk(id, {
      attributes: { exclude: ["password_hash"] },
    });

    if (!admin) {
      return next(new HttpError("can't find admin", 404));
    }

    return res.status(200).json({ success: true, data: admin });
  } catch (error) {
    return next(new HttpError("Server Error", 500));
  }
};

import bcrypt from "bcryptjs";
import { Admin } from "../../models/admin-controller/admin.model.js";
import { generateToken } from "../../utils/generateToken.js";
import HttpError from "../../utils/app.error.js";

// login admin
export const loginAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ where: { username } });

    const isMatch = await bcrypt.compare(password, admin.password_hash);

    if (!isMatch) {
      return next(new HttpError("password didn't match", 401));
    }

    const token = generateToken({
      id: admin.admin_id,
      role: admin.role,
    });

    return res.status(200).json({
      message: "Login Successfull",
      token,
      admin: {
        id: admin.admin_id,
        username: admin.username,
        role: admin.role,
        email: admin.email,
        profileUrl: admin.profileUrl,
      },
    });
  } catch (error) {
    return next(new HttpError("Server Error", 500));
  }
};

// sign up new admin
export const createAdmin = async (req, res, next) => {
  try {
    const { username, email, password, first_name, last_name, role } = req.body;

    // image file path

    const file = req.file;

    if (!file) {
      return next(new HttpError("image is required", 404));
    }

    // send hash password to database
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      username,
      email,
      first_name,
      last_name,
      password_hash: hashedPassword,
      role,
      profileUrl: req.file.path, // secure_url
      imagePublicId: req.file.filename, // public_id
    });

    // exlude that hashed password when sending created new admin
    const { password_hash, ...adminData } = admin.toJSON();

    return res.status(201).json({
      success: true,
      message: "admin added successfully",
      data: adminData,
    });
  } catch (error) {
    return next(new HttpError("Server error", 500));
  }
};

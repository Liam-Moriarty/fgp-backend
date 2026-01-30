import HttpError from "../../utils/app.error.js";
import { Announcement } from "../../models/announcement-model/announcement.model.js";
import { Admin } from "../../models/admin-controller/admin.model.js";
import { Category } from "../../models/announcement-model/category.model.js";
import { sequelize } from "../../config/database.js";

// create announcement
export const createAnnouncement = async (req, res, next) => {
  let transaction;
  try {
    const {
      admin_id,
      title,
      description,
      content,
      slug,
      featuredImg,
      contentImg,
    } = req.body;

    let category_name = req.body.category_name;

    // if single string, convert to array
    if (!Array.isArray(category_name)) {
      category_name = [category_name];
    }

    transaction = await sequelize.transaction();

    const announcement = await Announcement.create(
      {
        admin_id,
        title,
        description,
        content,
        slug,
        featuredImg,
        contentImg,
      },
      { transaction },
    );

    // find or create category
    const categoryInstances = await Promise.all(
      category_name.map(async (cat) => {
        const [category_name] = await Category.findOrCreate({
          where: { category_name: cat },
          defaults: { category_name: cat },
          transaction,
        });

        return category_name;
      }),
    );

    // attach category
    await announcement.addCategory(categoryInstances, { transaction });

    await transaction.commit();

    // reload announcement with category
    const announcementWithCategories = await Announcement.findOne({
      where: { announcement_id: announcement.announcement_id },
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["category_name"],
          through: { attributes: [] },
        },
        {
          model: Admin,
          as: "admin",
          attributes: ["admin_id", "username", "role"],
        },
      ],
    });

    return res.status(201).json({
      success: true,
      message: "announcement created successfully",
      data: announcementWithCategories,
    });
  } catch (error) {
    if (transaction) await transaction.rollback();
    return next(new HttpError(error.message || "Server Error", 500));
  }
};

// delete announcement
export const deleteAnnouncement = async (req, res, next) => {
  try {
    const { id } = req.params;

    const announcement = await Announcement.findByPk(id, {
      attributes: { exclude: ["password_hash"] },
    });

    if (!announcement) {
      return next(new HttpError("can't find announcement", 404));
    }

    await announcement.destroy();

    return res.status(200).json({
      success: true,
      message: "announcement deleted successfully",
      data: announcement,
    });
  } catch (error) {
    console.error(error);
    return next(new HttpError(error.message || "Server Error", 500));
  }
};

// get all announcements
export const getAnnouncements = async (req, res, next) => {
  try {
    const announcement = await Announcement.findAll({
      include: [
        {
          model: Admin,
          as: "admin",
          attributes: ["admin_id", "username", "role", "profileUrl"],
        },
        {
          model: Category,
          as: "category",
          attributes: ["category_id", "category_name"],
          through: { attributes: [] },
        },
      ], // no attributes specified → all columns
      order: [["createdAt", "DESC"]], // <-- order announcements by createdAt descending
    });

    if (!announcement) {
      return next(new HttpError("can't find announcements", 404));
    }

    return res.status(200).json({ success: true, data: announcement });
  } catch (error) {
    return next(new HttpError("Server Error", 500));
  }
};

// get single announcement
export const getAnnouncement = async (req, res, next) => {
  try {
    const { id } = req.params;

    const announcement = await Announcement.findByPk(id, {
      include: [
        {
          model: Admin,
          as: "admin",
          attributes: ["admin_id", "username", "role", "profileUrl"],
        },
        {
          model: Category,
          as: "category",
          attributes: ["category_id", "category_name"],
          through: { attributes: [] },
          order: [["createdAt", "DESC"]],
        },
      ],
    });

    if (!announcement) {
      return next(new HttpError("can't find announcement", 404));
    }

    return res.status(200).json({ success: true, data: announcement });
  } catch (error) {
    return next(new HttpError("Server Error", 500));
  }
};

import { DataTypes } from "sequelize";
import { sequelize } from "../../config/database.js";
import { Announcement } from "./announcement.model.js";
import { Category } from "./category.model.js";

export const AnnouncementCategory = sequelize.define(
  "AnnouncementCategory",
  {
    announcement_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: Announcement,
        key: "announcement_id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    category_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: Category,
        key: "category_id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  { tableName: "announcement_category", timestamps: true }
);

Announcement.belongsToMany(Category, {
  through: AnnouncementCategory,
  foreignKey: "announcement_id",
  otherKey: "category_id",
  as: "category",
});

Category.belongsToMany(Announcement, {
  through: AnnouncementCategory,
  foreignKey: "category_id",
  otherKey: "announcement_id",
  as: "announcement",
});

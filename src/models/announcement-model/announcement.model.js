import { DataTypes } from "sequelize";
import { sequelize } from "../../config/database.js";
import { Admin } from "../admin-controller/admin.model.js";

export const Announcement = sequelize.define(
  "Announcement",
  {
    announcement_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    admin_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Admin,
        key: "admin_id",
      },
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    featuredImg: {
      type: DataTypes.STRING,
    },
    contentImg: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "announcements",
    timestamps: true,
  }
);

Announcement.belongsTo(Admin, {
  foreignKey: "admin_id",
  as: "admin",
  onUpdate: "CASCADE", // child foreign keys are updated if parent primary key changes
  // onDelete: "CASCADE", // optional: what happens if user is deleted
});
// onDelete: "CASCADE" ensures that deleting a user will delete all their posts automatically.

Admin.hasMany(Announcement, {
  foreignKey: "admin_id",
  as: "announcements",
});

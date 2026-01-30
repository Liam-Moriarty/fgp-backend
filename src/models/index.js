import { sequelize } from "../config/database.js";
import { Admin } from "./admin-controller/admin.model.js";
import { Announcement } from "./announcement-model/announcement.model.js";
import { Category } from "./announcement-model/category.model.js";
import { AnnouncementCategory } from "./announcement-model/announcement.category.model.js";

// db stores models as an object
const db = {};

db.sequelize = sequelize;
db.Admin = Admin;
db.Announcement = Announcement;
db.Category = Category;
db.AnnouncementCategory = AnnouncementCategory;

export default db;

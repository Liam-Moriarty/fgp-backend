import { connectDb, sequelize } from "./config/database.js";
import app from "./index.js";

import db from "./models/index.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDb();

  // this code will drop or reset the tabel once
  // await sequelize.getQueryInterface().dropTable("Announcement");

  // Sync models
  await db.sequelize.sync(); // use { force: true } to drop and recreate tables

  app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
  });
};

startServer();

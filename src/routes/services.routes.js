import express from "express";
import { getNews } from "../controller/services-controllers.js/news.controller.js";

const router = express.Router();

router.get("/news", getNews);

export default router;

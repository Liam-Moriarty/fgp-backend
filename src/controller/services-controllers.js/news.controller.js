import { fetchNewsFromExternalAPI } from "../../services/news.services.js";
import HttpError from "../../utils/app.error.js";

export const getNews = async (req, res, next) => {
  try {
    const { country, category } = req.query;

    const news = await fetchNewsFromExternalAPI({ country, category });

    res.status(200).json({ status: true, data: news.articles });
  } catch (error) {
    next(new HttpError("Could not fetch news", 500));
  }
};

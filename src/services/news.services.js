import axios from "axios";

export const fetchNewsFromExternalAPI = async (params = {}) => {
  try {
    const response = await axios.get(process.env.GNEWS_URL, {
      params: {
        ...params,
        apikey: process.env.GNEWS_API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch news from external API");
  }
};

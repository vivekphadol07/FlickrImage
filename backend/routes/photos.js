const express = require("express");
const PhotoCache = require("../models/PhotoCache");

const router = express.Router();

const FLICKR_URL =
  "https://api.flickr.com/services/rest/?method=flickr.photos.getRecent&per_page=20&page=1&api_key=6f102c62f41998d151e5a1b48713cf13&format=json&nojsoncallback=1";

router.get("/", async (req, res) => {
  try {
    const cached = await PhotoCache.findOne();

    // ✅ Use native fetch (Node 18+)
    const response = await fetch(FLICKR_URL);
    const data = await response.json();

    // ✅ ADD url_s manually (IMPORTANT FIX)
    data.photos.photo = data.photos.photo.map(photo => ({
      ...photo,
      url_s: `https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_m.jpg`,
    }));

    if (!cached || JSON.stringify(cached.data) !== JSON.stringify(data)) {
      await PhotoCache.findOneAndUpdate(
        {},
        { data, lastUpdated: new Date() },
        { upsert: true }
      );
      return res.json(data);
    }

    return res.json(cached.data);
  } catch (err) {
    console.error("Flickr API Error:", err);

    const cached = await PhotoCache.findOne();
    if (cached) return res.json(cached.data);

    res.status(500).json({ error: "No data available" });
  }
});

module.exports = router;

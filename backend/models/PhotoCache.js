const mongoose = require("mongoose");

const PhotoCacheSchema = new mongoose.Schema({
  data: Object,
  lastUpdated: Date,
});

module.exports = mongoose.model("PhotoCache", PhotoCacheSchema);

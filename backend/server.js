require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const photosRoute = require("./routes/photos");

const app = express();

app.use(cors());
app.use("/api/photos", photosRoute);

mongoose.connect(process.env.MONGO_URI).then(() =>
  console.log("MongoDB connected")
);

app.listen(5000, () => console.log("Backend running on port 5000"));

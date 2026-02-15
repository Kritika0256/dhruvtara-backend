const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// TEMP DATA (hackathon demo ke liye)
let locations = {};
let sosAlerts = [];

// ✅ LOCATION SAVE API
app.post("/location", (req, res) => {
  const { userId, lat, lng } = req.body;

  locations[userId] = {
    lat,
    lng,
    time: new Date()
  };

  res.json({
    success: true,
    messag

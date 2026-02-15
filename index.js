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
    message: "Location saved"
  });
});

// ✅ SOS API
app.post("/sos", (req, res) => {
  const { userId, reason } = req.body;

  sosAlerts.push({
    userId,
    reason,
    time: new Date()
  });

  res.json({
    success: true,
    message: "SOS sent"
  });
});

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is Running");
});

// ✅ SERVER START (Render ke liye important)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Backend running on port", PORT);
});

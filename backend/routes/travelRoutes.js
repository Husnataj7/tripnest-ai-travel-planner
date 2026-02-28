const express = require("express");
const router = express.Router();
const generateItinerary = require("../services/itineraryService");

router.post("/plan", async (req, res) => {
  try {
    const { destination, budget, days, interests } = req.body;

    const result = await generateItinerary(destination, budget, days, interests);
    res.json(result);

  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
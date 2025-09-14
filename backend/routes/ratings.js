import express from "express";
import Rating from "../models/rating.js";

const router = express.Router();

// POST /api/ratings
router.post("/", async (req, res) => {
  try {
    const { rating, comment, storeId, userId } = req.body;
    const newRating = await Rating.create({ rating, comment, storeId, userId });
    res.json(newRating);
  } catch (err) {
    console.error("Error creating rating:", err);
    res.status(500).json({ error: "Failed to create rating" });
  }
});

// GET /api/ratings/:storeId
router.get("/:storeId", async (req, res) => {
  try {
    const { storeId } = req.params;
    const ratings = await Rating.findAll({ where: { storeId } });
    res.json(ratings);
  } catch (err) {
    console.error("Error fetching ratings:", err);
    res.status(500).json({ error: "Failed to fetch ratings" });
  }
});

export default router;

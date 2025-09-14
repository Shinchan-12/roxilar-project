// backend/routes/stores.js
import express from "express";
import Store from "../models/store.js";

const router = express.Router();

// GET all stores
router.get("/", async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load stores", error: err.message });
  }
});

// POST new store
router.post("/", async (req, res) => {
  try {
    const { name, address, ownerId } = req.body;
    const newStore = await Store.create({ name, address, ownerId });
    res.status(201).json(newStore);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create store", error: err.message });
  }
});

export default router;

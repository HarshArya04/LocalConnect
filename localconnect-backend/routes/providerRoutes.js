import express from "express";
import Provider from "../models/providerModel.js";

const router = express.Router();

// Get all providers
router.get("/", async (req, res) => {
  try {
    const providers = await Provider.find();
    res.json(providers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new provider
router.post("/", async (req, res) => {
  try {
    const { name, specialization, phone, location } = req.body;
    const provider = new Provider({ name, specialization, phone, location });
    await provider.save();
    res.status(201).json({ message: "Provider added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

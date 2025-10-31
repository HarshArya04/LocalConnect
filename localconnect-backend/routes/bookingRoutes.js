import express from "express";
import Booking from "../models/bookingModel.js";

const router = express.Router();

// Create a booking
router.post("/", async (req, res) => {
  try {
    const { userId, providerId, date } = req.body;
    const booking = new Booking({ userId, providerId, date });
    await booking.save();
    res.status(201).json({ message: "Booking created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get bookings for a user
router.get("/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId })
      .populate("providerId", "name specialization location");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

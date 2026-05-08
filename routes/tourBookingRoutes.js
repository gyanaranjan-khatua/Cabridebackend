const express = require("express");
const router = express.Router();
const { createTourBooking, getTourBookings } = require("../controllers/tourBookingController");
const auth = require("../middleware/authMiddleware");

// POST /api/tour-bookings -> create booking
router.post("/", createTourBooking);

// GET /api/tour-bookings -> list all bookings (admin)
router.get("/", auth, getTourBookings);

module.exports = router;

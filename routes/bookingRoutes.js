const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const db = require("../config/db");
const { createBooking } = require("../controllers/bookingController");

router.post("/", createBooking);

router.get("/", auth, (req, res) => {
  const sql = `
    SELECT 
      id,
      car_name,
      name,
      contact,
      pickup,
      dropoff,
      pickup_date,
      created_at
    FROM bookings
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Fetch bookings error:", err);
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

module.exports = router;

const express = require("express");
const router = express.Router();
const db = require("../config/db");
const { login } = require("../controllers/adminController");

/**
 * GET DASHBOARD STATS
 * URL: /api/admin/dashboard-stats
 */
router.get("/dashboard-stats", (req, res) => {
  db.query("SELECT COUNT(*) AS totalCars FROM cars", (err, cars) => {
    if (err) return res.status(500).json({ message: "Cars count failed" });

    db.query("SELECT COUNT(*) AS totalBookings FROM bookings", (err, bookings) => {
      if (err) return res.status(500).json({ message: "Bookings count failed" });

      db.query("SELECT COUNT(*) AS totalAdmins FROM admins", (err, admins) => {
        if (err) return res.status(500).json({ message: "Admins count failed" });

        db.query("SELECT COUNT(*) AS totalTours FROM tours", (err, tours) => {
          if (err) return res.status(500).json({ message: "Tours count failed" });

          db.query("SELECT COUNT(*) AS totalTourBookings FROM tour_bookings", (err, tourBookings) => {
            if (err) return res.status(500).json({ message: "Tour bookings count failed" });

            res.json({
              totalCars: cars[0].totalCars,
              totalBookings: bookings[0].totalBookings,
              totalAdmins: admins[0].totalAdmins,
              totalTours: tours[0].totalTours,
              totalTourBookings: tourBookings[0].totalTourBookings,
            });
          });
        });
      });
    });
  });
});

router.post("/login", login);

module.exports = router;

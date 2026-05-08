const db = require("../config/db");

// Create tour booking
exports.createTourBooking = (req, res) => {
  const { tour_name, user_name, contact_number, tour_type } = req.body;

  if (!tour_name || !user_name || !contact_number || !tour_type) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = `
    INSERT INTO tour_bookings
    (tour_name, user_name, contact_number, tour_type)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [tour_name, user_name, contact_number, tour_type],
    (err, result) => {
      if (err) {
        console.error("Tour booking insert error:", err);
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Tour booking stored successfully",
        bookingId: result.insertId,
      });
    }
  );
};

// Optional: get all bookings for admin
exports.getTourBookings = (req, res) => {
  const sql = `
    SELECT *
    FROM tour_bookings
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Fetch tour bookings error:", err);
      return res.status(500).json(err);
    }
    res.json(result);
  });
};

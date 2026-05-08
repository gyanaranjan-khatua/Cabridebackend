const db = require("../config/db");

exports.createBooking = (req, res) => {
  const {
    carName,
    name,
    pickup,
    dropoff,
    pickupDate,
    contact,
  } = req.body;

  if (
    !carName ||
    !name ||
    !pickup ||
    !dropoff ||
    !pickupDate ||
    !contact
  ) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = `
    INSERT INTO bookings
    (car_name, name, contact, pickup, dropoff, pickup_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [carName, name, contact, pickup, dropoff, pickupDate],
    (err, result) => {
      if (err) {
        console.error("Booking insert error:", err);
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Booking stored successfully",
        bookingId: result.insertId,
      });
    }
  );
};

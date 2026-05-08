const express = require("express");
const cors = require("cors");

const carRoutes = require("./routes/carRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");
const tourRoutes = require("./routes/tourRoutes");
const tourBookingRoutes = require("./routes/tourBookingRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/cars", carRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/tours", tourRoutes);
app.use("/api/tour-bookings", tourBookingRoutes);


module.exports = app;

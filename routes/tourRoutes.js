const express = require("express");
const router = express.Router();
const { getAllTours, createTour } = require("../controllers/tourController");
const upload = require("../middleware/upload"); // your existing multer

// Get all tours (public)
router.get("/", getAllTours);

// Create a new tour (admin)
router.post("/", upload.single("image"), createTour);

module.exports = router;

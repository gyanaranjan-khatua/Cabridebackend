const Tour = require("../models/tourModel");

exports.getAllTours = (req, res) => {
  Tour.getAllTours((err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
};

exports.createTour = (req, res) => {
  const { location_name } = req.body;

  if (!location_name || !req.file) {
    return res.status(400).json({ message: "Location and image required" });
  }

  const image = req.file.filename; // multer gives file info in req.file

  Tour.createTour({ location_name, image }, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({ message: "Tour created successfully" });
  });
};

const db = require("../config/db");
const Car = require("../models/CarModel");

exports.getCars = (req, res) => {
  Car.getAllCars((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};


exports.addCar = (req, res) => {
  const data = {
    name: req.body.name,
    image: req.file.filename,
    seats: req.body.seats,
    type: req.body.type,
    price12: req.body.price12,
    price24: req.body.price24,
  };

  Car.addCar(data, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Car added successfully" });
  });
};
exports.deleteCar = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM cars WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Car deleted successfully" });
  });
};
exports.updateCar = (req, res) => {
  const { id } = req.params;

  const data = {
    name: req.body.name,
    seats: req.body.seats,
    type: req.body.type,
    price12: req.body.price12,
    price24: req.body.price24,
  };

  if (req.file) {
    data.image = req.file.filename;
  }

  db.query("UPDATE cars SET ? WHERE id=?", [data, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Car updated successfully" });
  });
};
 exports.getCarCount = (req, res) => {
  Car.getCarCount((err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ count: result[0].count });
  });
};
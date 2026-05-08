const db = require("../config/db");

exports.getAllCars = (cb) => {
  db.query("SELECT * FROM cars WHERE status=1", cb);
};

exports.addCar = (data, cb) => {
  db.query("INSERT INTO cars SET ?", data, cb);
};
exports.getCarCount = (callback) => {
  db.query("SELECT COUNT(*) AS count FROM cars", callback);
};

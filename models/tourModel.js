const db = require("../config/db");

const Tour = {
  getAllTours: (callback) => {
    const sql = "SELECT * FROM tours ORDER BY id DESC";
    db.query(sql, callback);
  },

  createTour: (data, callback) => {
    const sql = "INSERT INTO tours (location_name, image) VALUES (?, ?)";
    db.query(sql, [data.location_name, data.image], callback);
  },
};

module.exports = Tour;

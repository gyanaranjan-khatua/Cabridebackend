const db = require("../config/db");

exports.findByEmail = (email, cb) => {
  db.query("SELECT * FROM admins WHERE email=?", [email], cb);
};

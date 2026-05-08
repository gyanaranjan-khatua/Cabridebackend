const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Admin = require("../models/AdminModel");

exports.login = (req, res) => {
  const { email, password } = req.body;

  Admin.findByEmail(email, async (err, result) => {
    if (err) return res.status(500).json({ message: "DB Error" });
    if (result.length === 0)
      return res.status(401).json({ message: "Invalid credentials" });

    const admin = result[0];
    const match = await bcrypt.compare(password, admin.password);

    if (!match)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: admin.id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({ token });
  });
};

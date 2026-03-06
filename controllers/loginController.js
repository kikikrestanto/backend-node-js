const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
const db = require("../config/db");

const login = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM master_users where email = ?";

  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ error: "Server errorr" });

    if (results.length === 0) {
      return res.status(401).json({ error: "Email tidak ditemukan" });
    }

    const user = results[0];

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err || !isMatch) {
        return res.status(401).json({ error: "Password salah" });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email },

        process.env.JWT_SECRET,

        { expiresIn: "1h" },
      );

      res.json({
        message: "Login berhasil",
        token,
      });
    });
  });
};

module.exports = {login};

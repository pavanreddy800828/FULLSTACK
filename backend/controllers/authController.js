const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 🔹 Check if user already exists
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).json({ message: "Database error" });

      if (result.length > 0) {
        return res.status(400).json({ message: "User already exists" });
      }

      // 🔹 Hash password
      const hashed = await bcrypt.hash(password, 10);

      // 🔹 Insert new user
      db.query(
        "INSERT INTO users (email, password) VALUES (?, ?)",
        [email, hashed],
        (err, result) => {
          if (err) {
            // 🔥 Extra safety (if UNIQUE constraint exists)
            if (err.code === "ER_DUP_ENTRY") {
              return res.status(400).json({ message: "User already exists" });
            }
            return res.status(500).json({ message: "Insert failed" });
          }

          res.status(201).json({ message: "User Registered" });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = result[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id }, "secretkey");

    res.json({ token });
  });
};
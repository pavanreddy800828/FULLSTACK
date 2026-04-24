const db = require("../config/db");

exports.getCourses = (req, res) => {
  db.query("SELECT * FROM courses", (err, result) => {
    if (err) return res.status(500).json({ message: "Failed to fetch courses" });
    res.json(result);
  });
};

exports.getCourseById = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM courses WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Failed to fetch course" });
    if (!result[0]) return res.status(404).json({ message: "Course not found" });
    res.json(result[0]);
  });
};
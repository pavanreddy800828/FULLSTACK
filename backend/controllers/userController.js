const db = require("../config/db");

// ✅ Get enrolled courses (Dashboard)
exports.getUserCourses = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT courses.* FROM courses
    JOIN enrollments 
    ON courses.id = enrollments.course_id
    WHERE enrollments.user_id = ?
  `;

  db.query(query, [userId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// ✅ Enroll course
exports.enrollCourse = (req, res) => {
  const userId = req.user.id;
  const { courseId } = req.body;

  // 🔍 Check if already enrolled
  const checkQuery = `
    SELECT * FROM enrollments 
    WHERE user_id = ? AND course_id = ?
  `;

  db.query(checkQuery, [userId, courseId], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length > 0) {
      return res.json({ message: "Already Enrolled" });
    }

    // ✅ Insert enrollment
    const insertQuery = `
      INSERT INTO enrollments (user_id, course_id)
      VALUES (?, ?)
    `;

    db.query(insertQuery, [userId, courseId], (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Course Enrolled Successfully" });
    });
  });
};
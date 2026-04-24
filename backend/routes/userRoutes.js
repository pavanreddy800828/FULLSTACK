const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

const {
  getUserCourses,
  enrollCourse
} = require("../controllers/userController");

router.get("/dashboard", auth, getUserCourses);
router.post("/enroll", auth, enrollCourse);

module.exports = router;
import { useNavigate } from "react-router-dom";

export default function CourseCard({ course }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/course/${course.id}`);
  };

  return (
    <div className="course-card" onClick={handleClick}>
      <img
        src={course.imgLink}
        alt={course.name}
        className="course-image"
      />

      <div className="course-content">
        <h3 className="course-title">{course.name}</h3>
        <p className="course-duration">Duration: {course.duration}</p>
        <p className="course-cost">₹{course.cost}</p>
      </div>
    </div>
  );
}
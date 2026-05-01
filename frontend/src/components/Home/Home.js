import { useEffect, useState } from "react";
import { API } from "../../api";
import Header from "../Header/Header";
import { useNavigate } from "react-router-dom";
import './Home.css'

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);
  const navigate = useNavigate();

  // 📥 Fetch all courses
  useEffect(() => {
    API.get("/courses").then(res => setCourses(res.data));
  }, []);

  // 📥 Fetch enrolled courses
  useEffect(() => {
    const token = localStorage.getItem("token");

    API.get("/user/dashboard", {
      headers: {
        Authorization: token
      }
    }).then(res => {
      const ids = res.data.map(c => c.id);
      setEnrolledIds(ids);
    });
  }, []);

  const handleEnroll = async (courseId) => {
    const token = localStorage.getItem("token");

    try {
      const res = await API.post(
        "/user/enroll",
        { courseId },
        {
          headers: {
            Authorization: token
          }
        }
      );

      alert(res.data.message);

      setEnrolledIds(prev => [...prev, courseId]);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Header />
      <div className="homeContainer">
      <div className="homeCardsContainer" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {courses.map(course => (
          <div className="homeCourseCard"
            key={course.id}
            style={{  padding: "15px" }}
          >
            <img src={course.imgLink} width="200" alt="course" className="homeCourseImg" />
             <div>
               <h3 className="homeCourseName">{course.name}</h3>
            <p className="homeCourseDetails"><span className="homecourseDetailsTab">Duration</span>{course.duration} </p>
            <p className="homeCourseDetails"><span className="homecourseDetailsTab">Price</span>₹{course.cost} /-</p>
            <div className="homeCourseBtnContainer">
               <button className="homeCourseViewBtn homeCourseBtn" onClick={() => navigate(`/course/${course.id}`)}>
              View Details
            </button>
                        <br /><br />

            <button
            className="homeCourseEnrollBtn homeCourseBtn"
              disabled={enrolledIds.includes(course.id)}
              onClick={() => handleEnroll(course.id)}
            >
              {enrolledIds.includes(course.id)
                ? "Enrolled"
                : "Add Course"}
            </button>
              </div>
              </div>


            
          </div>
        ))}
      </div>
      </div>
    </>
  );
}
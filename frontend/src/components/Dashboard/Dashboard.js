import { useEffect, useState } from "react";
import { API } from "../../api";
import { courseTopics, URL } from "../../topics";

import Header from "../Header/Header";
import "./Dashboard.css";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    API.get("/user/dashboard")
      .then(res => setCourses(Array.isArray(res.data) ? res.data : []))
      .catch(() => setCourses([]));
  }, []);

  return (
    <>
      <Header />
      <div className="dashboardContainer">
        <h2>My Courses</h2>

        <div className="myCoursesContainer">
          {courses.map((c) => {
            const topics = courseTopics[c.id] || [];
            const imgUrl = URL[c.id];

            return (
              <div key={c.id} className="dashboardCourseContainer">
                
                {imgUrl ? (
                  <img
                    src={imgUrl}
                    className="dashboardCourseImg"
                    alt={c.name}
                  />
                ) : (
                  <div className="dashboardCourseImg">No Image</div>
                )}

                <h2 className="dashboardCourseName">{c.name}</h2>

                <ul className="dashboardTopicsContaienr">
                  {Array.isArray(topics) &&
                    topics.map((topic, index) => (
                      <li key={index} className="dashboardTopicname">
                        {topic}
                      </li>
                    ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
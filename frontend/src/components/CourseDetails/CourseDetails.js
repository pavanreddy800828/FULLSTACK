import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { API } from "../../api";
import { courseTopics } from "../../topics";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import Header from "../Header/Header";
import "./CourseDetails.css";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState({});

  const topics = courseTopics[id] || []; // ✅ FIX

  useEffect(() => {
    API.get(`/courses/${id}`)
      .then(res => setCourse(res.data || {}))
      .catch(() => setCourse({}));
  }, [id]);

  return (
    <>
      <Header />
      <div className="courseDetailsContainer">
        <div className="couDetailsSubContainer">
          
          <div>
            {course.imgLink ? (
              <img
                src={course.imgLink}
                className="courseDetailsImg"
                width="300"
                alt={course.name}
              />
            ) : (
              <div className="courseDetailsImg">No Image</div>
            )}
          </div>

          <div className="courseDetailsDescCon">
            <h2 className="courseDetailsName">{course.name}</h2>

            <p className="courseDetailsDuration">
              Duration : {course.duration}
            </p>

            <p className="courseDetailsPrice">
              Original Price : ₹<span>{course.cost}</span>
            </p>

            <p className="courseDetailsOPrice">
              Offer Price : ₹
              {course.cost ? course.cost - course.cost / 10 : 0}
            </p>

            <div className="ratingContainer">
              <FaStar className="starItem" />
              <FaStar className="starItem" />
              <FaStar className="starItem" />
              <FaStar className="starItem" />

              {id % 3 === 0 && <FaStar className="starItem" />}
              {id % 3 === 1 && <FaRegStar className="starItem" />}
              {id % 3 === 2 && <FaStarHalfAlt className="starItem" />}
            </div>
          </div>
        </div>

        <h1 className="tobeCoveredHeading">Topics to be Covered!</h1>

        <ul className="courseDetailsTopics">
          {topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
import React from "react";

function Courses({title, description, duration}) {
  return (
    <div className="course-card">
      <h3>{title}</h3>

      <p>{description}</p>

      <h4>{duration}</h4>

      <button>Enroll Now</button>
    </div>
  );
}

export default Courses;
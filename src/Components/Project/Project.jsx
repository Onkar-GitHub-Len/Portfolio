import React from "react";
import "./Project.css";
import { arrow_icon, theme_pattern } from "../../assets";
import mywork_data from "../../assets/mywork_data";
import { useNavigate } from "react-router-dom";

const Project = () => {
  const navigate = useNavigate();

  return (
    <div id="projects" className="projects">
      <div className="project title">
        <h1>My Projects</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <div className="project-container">
        {mywork_data.map((projects, index) => {
          return (
            <div className="project-format" key={index}>
              <h3>{projects.w_no}</h3>
              <h2>{projects.w_name}</h2>
              <p>{projects.w_technologies}</p>

              <div
                className="projects-readmode"
                onClick={() => navigate(`/project/${projects.w_no}`)}
              >
                <p>Read More</p>
                <img src={arrow_icon} alt="arrow icon" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Project;

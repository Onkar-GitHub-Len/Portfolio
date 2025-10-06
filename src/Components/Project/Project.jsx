import React from "react";
import "./Project.css";
import { arrow_icon, theme_pattern } from "../../assets";
import projects_Data from "../../assets/services_data";

const Project = () => {
  return (
    <div id="projects" className="projects">
      <div className="project title">
        <h1>My Projects </h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="project-container">
        {projects_Data.map((projects, index) => {
          return (
            <div className="project-format" key={index}>
              <h3>{projects.s_no}</h3>
              <h2>{projects.s_name}</h2>
              <p>{projects.s_desc}</p>
              <div className="projects-readmode">
                <p>Read More</p>
                <img src={arrow_icon} alt="" srcset="" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Project;

import React from "react";
import "./ProjectDetails.css";
import { useParams } from "react-router-dom";
import mywork_data from "../../assets/mywork_data";

const ProjectDetails = () => {
  const { id } = useParams();

  const project = mywork_data.find((p) => p.w_no === Number(id));

  if (!project) {
    return <h1 className="not-found">Project Not Found</h1>;
  }

  return (
    <div className="project-details-page">
      <div className="project-card">
        <h1 className="project-title">{project.w_name}</h1>

        <p className="project-description">{project.w_description}</p>

        <h3 className="project-tech-title">Technologies Used</h3>

        <div className="tech-list">
          {project.w_allTechnologies?.map((tech, index) => (
            <span className="tech-badge" key={index}>
              {tech}
            </span>
          ))}
        </div>

        <a href={project.w_GitLink} target="_blank" rel="noopener noreferrer">
          <button className="project-btn">View Project</button>
        </a>
      </div>
    </div>
  );
};

export default ProjectDetails;

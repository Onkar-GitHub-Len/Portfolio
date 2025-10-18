import React, { useEffect, useRef, useState } from "react";
import { profile_img, profilepng, theme_pattern } from "../../assets";
import "./About.css";

const About = () => {
  const [visible, setVisible] = useState(false);
  const [readMore, setReadMore] = useState(false); // new state
  const sectionRef = useRef(null);

  // Trigger animation when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  const fullText = `Hello! I’m Onkar Dheemate, I’m a passionate and
  detail-oriented Frontend Developer and aspiring Software Engineer
  with a strong interest in building interactive, responsive, and
  user-friendly web applications. My journey in tech began with a
  curiosity for how the web works, which gradually evolved into a
  deep interest in programming and design. I enjoy transforming
  creative ideas into clean, functional, and visually appealing
  interfaces using modern technologies like React, JavaScript, and
  Tailwind CSS. I have completed my Bachelor of Computer
  Applications (BCA) in 2025, where I developed a solid foundation
  in both theoretical and practical aspects of computer science.
  Alongside frontend development, I’m currently learning about
  software testing, cloud computing, and virtual machines to expand
  my understanding of system performance and deployment
  environments. My long-term goal is to grow into a full-stack or
  cloud automation engineer, bridging the gap between development
  and operations to create scalable, secure, and efficient digital
  solutions. I love learning new tools, collaborating on innovative
  projects, and continuously improving my coding and problem-solving
  skills to stay up-to-date with the evolving tech landscape.`;

  const shortText = fullText.slice(0, 400); // preview text
  return (
    <div id="about" className="about" ref={sectionRef}>
      {/* Title Section */}
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="theme pattern" />
      </div>

      {/* Main About Section */}
      <div className="about-section">
        {/* Left Side Image */}
        <div className="about-left">
          <img src={profilepng} alt="profile" />
        </div>

        {/* Right Side Content */}
        <div className="about-right">
          <div className="about-para">
            <p>{readMore ? fullText : `${shortText}...`}</p>
            <button
              className="read-more-btn"
              onClick={() => setReadMore(!readMore)}
            >
              {readMore ? "Read Less" : "Read More"}
            </button>
          </div>

          {/* Skills Section */}
          <div className="about-skills">
            <h2>Technical Skills</h2>

            <div className="skill-item">
              <p>Programming Languages</p>
              <div className="skill-bar">
                <div
                  className={`fill ${visible ? "visible" : ""}`}
                  style={{ "--width": "85%" }}
                >
                  Java, JavaScript, Python
                </div>
              </div>
            </div>

            <div className="skill-item">
              <p>Web Technologies</p>
              <div className="skill-bar">
                <div
                  className={`fill ${visible ? "visible" : ""}`}
                  style={{ "--width": "90%" }}
                >
                  HTML, CSS, React, Node.js, Tailwind CSS
                </div>
              </div>
            </div>

            <div className="skill-item">
              <p>Database & Cloud</p>
              <div className="skill-bar">
                <div
                  className={`fill ${visible ? "visible" : ""}`}
                  style={{ "--width": "75%" }}
                >
                  MySQL, MongoDB, AWS Basics
                </div>
              </div>
            </div>

            <div className="skill-item">
              <p>Concepts & OS</p>
              <div className="skill-bar">
                <div
                  className={`fill ${visible ? "visible" : ""}`}
                  style={{ "--width": "80%" }}
                >
                  DSA, OOPs, Networking, Linux
                </div>
              </div>
            </div>

            <div className="skill-item">
              <p>Tools</p>
              <div className="skill-bar">
                <div
                  className={`fill ${visible ? "visible" : ""}`}
                  style={{ "--width": "70%" }}
                >
                  Git, GitHub
                </div>
              </div>
            </div>
          </div>

          {/* Certifications Section */}
          <div className="about-certifications">
            <h2>Certifications</h2>
            <ul>
              <li>Deloitte: Technology Job Simulation</li>
              <li>
                AWS: Skills and Best Practices for Cloud Support Associates
              </li>
              <li>AWS Cloud Technical Essentials</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

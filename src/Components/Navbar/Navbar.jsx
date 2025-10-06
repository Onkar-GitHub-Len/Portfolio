import React from "react";
import "./Navbar.css";
import { logo } from "../../assets";

const Navbar = () => {
  // Function to scroll smoothly to section by ID
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="navbar">
      <img src={logo} alt="Logo" />

      <ul className="nav-menu">
        <li onClick={() => scrollToSection("hero")}>Home</li>
        <li onClick={() => scrollToSection("about")}>About Me</li>
        <li onClick={() => scrollToSection("projects")}>Projects</li>
        <li onClick={() => scrollToSection("footer")}>Contact</li>
      </ul>

      <div className="nav-connect" onClick={() => scrollToSection("contact")}>
        Connect With Me
      </div>
    </div>
  );
};

export default Navbar;

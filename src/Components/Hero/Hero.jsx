import React, { useEffect, useState } from "react";
import { profile, profile_img, profilepng } from "../../assets";
import "./Hero.css";

const Hero = () => {
  const greetings = ["Namaste", "Vanakkam", "Bonjour", "Hallo"];
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setGreetingIndex((i) => (i + 1) % greetings.length),
      1000 // change greeting every 1 second (as requested)
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero" id="hero">
      <img src={profilepng} alt="" />
      <h1 className="fade-in delay-1">
        <span
          className="greeting-wrapper"
          aria-live="polite"
          aria-atomic="true"
        >
          <span key={greetingIndex} className="greeting-text">
            {greetings[greetingIndex]}
          </span>
        </span>
        !<br /> My name is <span className="name">Onkar Dheemate</span>, and I’m
        a frontend developer based in India.
      </h1>
      <p>
        I’m really glad you stopped by my portfolio! Here, you’ll discover my
        projects, skills, and the journey I’ve taken as a developer. Each
        project reflects creativity, care, and a passion for building efficient
        solutions. Feel free to explore—I truly appreciate your visit!
      </p>
      {/* <div className="hero-action">
        <div className="hero-connect">Connext with me</div>
        <div className="hero-resume">My Resume</div>
      </div> */}
    </div>
  );
};

export default Hero;

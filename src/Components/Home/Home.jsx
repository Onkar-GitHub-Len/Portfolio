import React from "react";
import Navbar from "../Navbar/Navbar";
import Hero from "../Hero/Hero";
import About from "../About/About";
import Project from "../Project/Project";
import ProjectDetails from "../ProjectDetails/ProjectDetails";
import Contact from "../Contacts/Contact";
import Footer from "../Footer/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Project />
      <Contact />
    </>
  );
};

export default Home;

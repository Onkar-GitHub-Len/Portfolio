import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import Project from "./Components/Project/Project";
import ProjectDetails from "./Components/ProjectDetails/ProjectDetails.jsx";
import Contact from "./Components/Contacts/Contact";
import Footer from "./Components/Footer/Footer";
import Home from "./Components/Home/Home.jsx";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Project />} /> */}

        {/* NEW ROUTE */}
        <Route path="/project/:id" element={<ProjectDetails />} />

        {/* <Route path="/contact" element={} /> */}
      </Routes>

      <Footer />
    </>
  );
}

export default App;

import React from 'react'
import Nav from "./nav";
import { Link } from 'react-router-dom';
let styles = {
  fontSize: "1.6rem",
  cursor: "pointer",
  color: "#1d4ed8",
  fontWeight: "700",
  lineHeight: "50px",
  textDecoration: "none",

}
const Projects = () => {
  return (
    <>
      <Nav />
      <div className="page projects">
        <h2>Projects</h2>
        <div className="project-card">
          <a href='https://github.com/Rahulverma143/FrontEndA/tree/main/Tailwind_Css/tailwind_project/sportify_clone' style={styles}>Spotify Clone</a>
          <p>A fully responsive music streaming app clone inspired by Spotify.</p>
        </div>
        <div className="project-card">
          <a href='https://github.com/Rahulverma143/FrontEndA/tree/main/Tailwind_Css/tailwind_project/classroom_clone' style={styles}>Classroom Clone</a>
          <p>A classroom collaboration tool inspired by Google Classroom.</p>
        </div>
        <div className="project-card">
          <a href='https://github.com/Rahulverma143/FrontEndA/tree/main/Tailwind_Css/tailwind_project/zomato_clone' style={styles}>Zomato Clone</a>
          <p>A Zomato Clone UI built with modern design techniques.</p>
        </div>
      </div>
    </>
  );
};

export default Projects;
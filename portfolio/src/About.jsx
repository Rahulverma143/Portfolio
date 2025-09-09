import React from 'react'
import './index.css'
import Nav from "./nav";

const About = () => {
  return (
   <>
    <Nav/>
    <div className="page about">
      <h2>About Me</h2>
      <p>Hey there! I’m Rahul Verma, a Full Stack Java Developer who thrives on turning complex ideas into seamless, interactive, and high-performing web applications using Java, React, and cutting-edge technologies.</p>
      <h3>Education</h3>
      <p>B.Tech in Information Technology – Recent Graduate</p>
      <p className="muted">2021 - 2025 | Engineering College Bikaner</p>
    </div>
    </>
  );
};

export default About;

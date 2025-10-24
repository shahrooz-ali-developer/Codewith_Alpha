import React from "react";
import "./Portfolio.css";

import webvid from "../../assets/portfolio-1.mp4";
import appvid from "../../assets/portfolio-2.mp4";
import ecomvid from "../../assets/portfolio-3.mp4";

const Portfolio = () => {
  const projects = [
    {
      title: "Web Design Project",
      description:
        "A modern and responsive website built using React and CSS animations.",
      video: webvid,
    },
    {
      title: "To-Do App",
      description:
        "An elegant app interface designed with React Native and Figma.",
      video: appvid,
    },
    {
      title: "E-commerce Dashboard",
      description:
        "A full-stack MERN admin dashboard for managing sales and inventory.",
      video: ecomvid,
    },
  ];

  return (
    <section id="portfolio" className="portfolio">
      <h2 className="section-title">My Portfolio</h2>
      <p className="section-subtitle">Some of my recent works</p>

      <div className="portfolio-container">
        {projects.map((project, index) => (
          <div key={index} className="portfolio-card">
            {/* 👇 Replaced <img> with <video> */}
            <video
              src={project.video}
              className="portfolio-video"
              autoPlay
              loop
              muted
              playsInline
            ></video>

            <div className="portfolio-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;

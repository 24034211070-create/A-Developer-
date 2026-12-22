"use client";

import { useEffect, useRef, useState } from "react";
import "./Work.css";

const projects = [
  {
    number: "01",
    name: "Apple Tech Store",
    category: "E-COMMERCE DEVELOPMENT",
    description:
      "A premium Apple products e-commerce website designed to deliver a smooth and modern shopping experience.",
    url: "https://apple-tech-store.onrender.com",
    image: "/images/Apple.png",
    imageAlt: "Apple Tech Store website design",
  },
  {
    number: "02",
    name: "Sunex Solar Solutions",
    category: "WEB DEVELOPMENT",
    description:
      "A modern solar energy website built to showcase sustainable energy solutions, explore solar services, and provide visitors with a clear and engaging digital experience.",
    url: "https://sunex-solar-project.onrender.com",
    image: "/images/Sunex.png",
    imageAlt: "Sunex Solar Solutions website design",
  },
  {
    number: "03",
    name: "EXOYA The Life Style",
    category: "WEB DEVELOPMENT",
    description:
      "A lifestyle-focused e-commerce platform featuring a modern visual identity, thoughtfully designed product presentation, and a smooth shopping experience across the website.",
    url: "",
    image: "/images/Exoya.png",
    imageAlt: "EXOYA lifestyle website design",
  },
  {
    number: "04",
    name: "Nivora Luxury",
    category: "WEB DEVELOPMENT",
    description:
      "A luxury fashion e-commerce experience designed with an elegant visual identity, premium product presentation, and a refined interface that makes online shopping feel effortless.",
    url: "https://nivora-luxury-frontend.onrender.com",
    image: "/images/Nivora.png",
    imageAlt: "Nivora Luxury website design",
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  const [activeProject, setActiveProject] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const project = projects[activeProject];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`work-section ${isVisible ? "work-visible" : ""}`}
    >
      <div className="work-container">
        <div className="work-heading">
          <span className="work-index">03 / SELECTED WORK</span>

          <div className="work-heading-content">
            <h2>
              THINGS
              <br />
              I&apos;VE <span>BUILT.</span>
            </h2>

            <p>
              A collection of digital experiences, creative ideas and projects
              brought to life through development.
            </p>
          </div>
        </div>

        <div className="work-showcase">
          <div className="work-navigation">
            <span className="work-nav-label">EXPLORE PROJECTS</span>

            <div className="work-project-list">
              {projects.map((item, index) => (
                <button
                  key={item.number}
                  type="button"
                  className={`work-project-button ${
                    activeProject === index ? "active" : ""
                  }`}
                  onClick={() => setActiveProject(index)}
                  aria-pressed={activeProject === index}
                >
                  <span className="work-project-number">{item.number}</span>

                  <span className="work-project-name">{item.name}</span>

                  <span className="work-project-arrow">↗</span>
                </button>
              ))}
            </div>

            <span className="work-nav-footer">SELECT A PROJECT TO EXPLORE</span>
          </div>

          <div className="work-details">
            <div className="work-preview" key={project.number}>
              <div className="preview-topbar">
                <div className="preview-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <span className="preview-address">
                  {project.name.toLowerCase().replaceAll(" ", "")}.com
                </span>

                <span className="preview-menu">•••</span>
              </div>

              <div className="preview-image-container">
                <img
                  key={project.image}
                  src={project.image}
                  alt={project.imageAlt}
                  className="work-project-image"
                />

                <div className="preview-image-overlay">
                  <span>PROJECT {project.number}</span>
                  <span>{project.category}</span>
                </div>
              </div>
            </div>

            <div className="work-project-info" key={`${project.number}-info`}>
              <div className="work-project-description">
                <span className="work-category">{project.category}</span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>
              </div>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-visit-link"
                >
                  VISIT LIVE WEBSITE <span>↗</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="work-bottom">
          <span>DESIGNING IDEAS. BUILDING EXPERIENCES.</span>

          <span>
            {String(activeProject + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}

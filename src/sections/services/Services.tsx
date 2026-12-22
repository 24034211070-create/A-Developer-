"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building modern, responsive and high-performance interfaces with clean, maintainable code.",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    number: "02",
    title: "Interactive Experiences",
    description:
      "Bringing websites to life with thoughtful motion, smooth transitions and engaging interactions.",
    tags: ["GSAP", "Framer Motion", "Animation"],
  },
  {
    number: "03",
    title: "Responsive Web Design",
    description:
      "Creating seamless layouts that look and work beautifully across desktop, tablet and mobile.",
    tags: ["Responsive UI", "CSS", "Tailwind"],
  },
  {
    number: "04",
    title: "Website Development",
    description:
      "Turning ideas and designs into polished, functional websites with attention to every detail.",
    tags: ["UI Implementation", "Performance", "Details"],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-intro > *",
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-intro",
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".services-row",
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-list",
            start: "top 82%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="services-section" id="services" ref={sectionRef}>
      <div className="services-container">
        <div className="services-topline">
          <span>03 / WHAT I DO</span>
          <span>MY SERVICES</span>
        </div>

        <div className="services-layout">
          <div className="services-intro">
            <span className="services-kicker">WHAT I BRING TO THE WEB</span>

            <h2>
              Thoughtful
              <br />
              work. <span>Meaningful</span>
              <br />
              experiences.
            </h2>

            <p>
              I combine development, design thinking and motion to create
              digital experiences that feel intuitive, look distinctive and work
              beautifully.
            </p>

            <div className="services-note">
              <span className="services-note-dot" />
              <span>DETAILS MATTER. EVERY PIXEL COUNTS.</span>
            </div>
          </div>

          <div className="services-list">
            {services.map((service) => (
              <article className="services-row" key={service.number}>
                <div className="services-row-main">
                  <span className="services-number">{service.number}</span>

                  <div className="services-row-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <div className="services-tags">
                      {service.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <span className="services-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>

        <div className="services-bottomline">
          <span>DESIGNED WITH PURPOSE</span>
          <span>BUILT WITH PRECISION</span>
        </div>
      </div>
    </section>
  );
}

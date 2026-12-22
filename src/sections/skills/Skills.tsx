"use client";

import { useEffect, useRef } from "react";
import "./Skills.css";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "PostgreSQL",
];

const emptyBalls = 4;

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ballsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const balls = ballsRef.current.filter(
      (ball): ball is HTMLDivElement => ball !== null,
    );

    let mouseX = -1000;
    let mouseY = -1000;
    let animationId = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = event.clientX - rect.left;
      mouseY = event.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const animate = () => {
      balls.forEach((ball) => {
        const rect = ball.getBoundingClientRect();
        const parentRect = container.getBoundingClientRect();

        const x = rect.left - parentRect.left + rect.width / 2;
        const y = rect.top - parentRect.top + rect.height / 2;

        const dx = x - mouseX;
        const dy = y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        let pushX = 0;
        let pushY = 0;

        if (distance < 180 && distance > 0) {
          const force = (180 - distance) / 180;
          pushX = (dx / distance) * force * 35;
          pushY = (dy / distance) * force * 35;
        }

        ball.style.setProperty("--move-x", `${pushX}px`);
        ball.style.setProperty("--move-y", `${pushY}px`);
      });

      animationId = requestAnimationFrame(animate);
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <span>05 / MY SKILLS</span>
        <h2>
          TECH STACK<span>.</span>
        </h2>
        <p>Technologies and tools I use to build digital experiences.</p>
      </div>

      <div className="skills-field" ref={containerRef}>
        {skills.map((skill, index) => (
          <div
            className={`skill-bubble bubble-${index + 1}`}
            key={skill}
            ref={(element) => {
              ballsRef.current[index] = element;
            }}
          >
            {skill}
          </div>
        ))}

        {Array.from({ length: emptyBalls }).map((_, index) => (
          <div
            className={`skill-bubble empty-bubble empty-${index + 1}`}
            key={`empty-${index}`}
            ref={(element) => {
              ballsRef.current[skills.length + index] = element;
            }}
          >
            +
          </div>
        ))}
      </div>

      <div className="skills-bottom">
        <span>LEARNING NEVER STOPS.</span>
        <span>MOVE YOUR CURSOR TO INTERACT ↗</span>
      </div>
    </section>
  );
}

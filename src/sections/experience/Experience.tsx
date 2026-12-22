"use client";

import { useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown, RotateCcw, Sparkles } from "lucide-react";
import "./Experience.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type JourneyItem = {
  id: string;
  number: string;
  period: string;
  role: string;
  category: string;
  summary: string;
  stack: string[];
  highlights: string[];
  status: string;
};

const JOURNEY: JourneyItem[] = [
  {
    id: "journey-01",
    number: "01",
    period: "THE BEGINNING",
    role: "Web Development Foundations",
    category: "FOUNDATIONS",
    summary:
      "Started exploring how websites are built and developed a foundation in the core technologies of the web.",
    stack: ["HTML", "CSS", "Bootstrap"],
    highlights: [
      "Learned to structure web pages using HTML.",
      "Practised layouts, styling and responsive design with CSS.",
      "Explored Bootstrap to build responsive interfaces.",
    ],
    status: "FOUNDATION",
  },
  {
    id: "journey-02",
    number: "02",
    period: "FRONTEND DEVELOPMENT",
    role: "Creating Interactive Interfaces",
    category: "FRONTEND",
    summary:
      "Moved towards building interactive user experiences and creating modern interfaces with frontend technologies.",
    stack: ["JavaScript", "React.js", "Tailwind CSS"],
    highlights: [
      "Learned JavaScript fundamentals and interactive behaviour.",
      "Built component-based interfaces with React.js.",
      "Used Tailwind CSS to create responsive UI designs.",
    ],
    status: "LEARNED",
  },
  {
    id: "journey-03",
    number: "03",
    period: "BACKEND DEVELOPMENT",
    role: "Exploring the Backend",
    category: "BACKEND",
    summary:
      "Expanded beyond the frontend to understand server-side development, APIs and database fundamentals.",
    stack: ["Node.js", "Express.js", "PostgreSQL"],
    highlights: [
      "Exploring server-side development with Node.js.",
      "Learning to build backend routes and APIs with Express.js.",
      "Working with PostgreSQL database fundamentals.",
    ],
    status: "LEARNING",
  },
  {
    id: "journey-04",
    number: "04",
    period: "CURRENTLY EXPLORING",
    role: "Next.js Development",
    category: "CURRENT",
    summary:
      "Continuing to expand my development skills by learning Next.js and exploring modern full-stack workflows.",
    stack: ["Next.js", "React.js", "JavaScript"],
    highlights: [
      "Currently learning Next.js.",
      "Exploring routing and modern application structure.",
      "Continuing to build practical development projects.",
    ],
    status: "IN PROGRESS",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>("journey-01");
  const [replayKey, setReplayKey] = useState(0);

  const filters = useMemo(() => {
    const allTags = new Set<string>(["All"]);

    JOURNEY.forEach((item) => {
      item.stack.forEach((tech) => allTags.add(tech));
    });

    return Array.from(allTags);
  }, []);

  const filteredJourney = useMemo(() => {
    if (activeFilter === "All") return JOURNEY;

    return JOURNEY.filter((item) => item.stack.includes(activeFilter));
  }, [activeFilter]);

  useGSAP(
    () => {
      gsap.from(".journey-header-anim", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      const spine = sectionRef.current?.querySelector(".journey-spine-fill");

      if (spine) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: ".journey-timeline",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.7,
            },
          },
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>(".journey-card");

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 45,
            rotateX: 7,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    },
    {
      scope: sectionRef,
      dependencies: [activeFilter, replayKey],
      revertOnUpdate: true,
    },
  );

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - rect.left}px`,
    );

    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - rect.top}px`,
    );
  };

  const handleFilter = (tag: string) => {
    setActiveFilter(tag);
    setExpandedId(null);
  };

  const replayAnimations = () => {
    setReplayKey((current) => current + 1);

    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section ref={sectionRef} id="experience" className="journey-section">
      <div className="journey-glow journey-glow-one" />
      <div className="journey-glow journey-glow-two" />

      <div className="journey-container">
        {/* Section Header */}
        <div className="journey-header">
          <div className="journey-eyebrow journey-header-anim">
            <Sparkles size={14} />
            <span>BEHIND THE CODE</span>
          </div>

          <h2 className="journey-title journey-header-anim">
            My Development
            <span> Journey.</span>
          </h2>

          <p className="journey-description journey-header-anim">
            Every skill starts somewhere. Explore my learning journey, the
            technologies I have explored and what I am learning next.
          </p>

          <div className="journey-filter-area journey-header-anim">
            <span className="filter-label">EXPLORE BY TECHNOLOGY</span>

            <div className="journey-filters">
              {filters.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleFilter(tag)}
                  className={`journey-filter ${
                    activeFilter === tag ? "active" : ""
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Journey Timeline */}
        <div className="journey-timeline">
          <div className="journey-spine-track" />
          <div className="journey-spine-fill" />

          <div className="journey-list">
            {filteredJourney.map((item) => {
              const isOpen = expandedId === item.id;

              return (
                <article className="journey-item" key={item.id}>
                  <span className="journey-node">
                    <span />
                  </span>

                  <div className="journey-card" onMouseMove={handleMouseMove}>
                    <div className="journey-card-glow" />

                    <div className="journey-card-content">
                      <div className="journey-card-top">
                        <div className="journey-card-info">
                          <div className="journey-period">
                            <span className="journey-number">
                              {item.number}
                            </span>
                            <span>{item.period}</span>
                          </div>

                          <h3>{item.role}</h3>

                          <p>{item.summary}</p>
                        </div>

                        <span className="journey-status">{item.status}</span>
                      </div>

                      <div className="journey-card-bottom">
                        <div className="journey-tags">
                          {item.stack.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>

                        <button
                          type="button"
                          className="journey-expand"
                          onClick={() => setExpandedId(isOpen ? null : item.id)}
                          aria-expanded={isOpen}
                        >
                          {isOpen ? "Show less" : "Explore more"}
                          <ChevronDown
                            size={16}
                            className={isOpen ? "rotated" : ""}
                          />
                        </button>
                      </div>

                      <div
                        className={`journey-details ${
                          isOpen ? "journey-details-open" : ""
                        }`}
                      >
                        <div className="journey-details-inner">
                          <span className="journey-details-label">
                            WHAT I EXPLORED
                          </span>

                          <ul>
                            {item.highlights.map((highlight, index) => (
                              <li key={index}>
                                <span className="journey-bullet" />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredJourney.length === 0 && (
            <p className="journey-empty">
              No journey entries found for this technology.
            </p>
          )}
        </div>

        {/* Bottom Note */}
        <div className="journey-footer">
          <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>

          <button type="button" onClick={replayAnimations}>
            <RotateCcw size={14} />
            Replay experience
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";

const projects = [
  {
    number: "01",
    name: "Apple Tech Store",
    category: "E-COMMERCE DEVELOPMENT",
    description:
      "A premium Apple products e-commerce website designed to deliver a smooth and modern shopping experience.",
    year: "2026",
    image:
      "https://cdn.leonardo.ai/users/2cf22bd3-7f70-4f05-bd4b-96e487812259/generations/1f1fb6cf-74b1-6a10-abf4-fa751668a41c/openai/gpt-image-2.5-sunburst_Create_a_premium_ultra-realistic_e-commerce_website_homepage_screenshot_for_an_A-0.jpg?w=1250",
    link: "https://apple-tech-store.onrender.com/",
  },
  {
    number: "02",
    name: "Sunex Solar Solutions",
    category: "WEB DEVELOPMENT",
    description:
      "A modern solar energy website built to showcase sustainable energy solutions, explore solar services, and provide visitors with a clear and engaging digital experience.",
    year: "2026",
    image:
      "https://cdn.leonardo.ai/users/2cf22bd3-7f70-4f05-bd4b-96e487812259/generations/1f1fb799-458d-63e0-b28b-c5216b43bb5d/bytedance/seedream-5.0-flash_Create_a_premium_ultra-realistic_website_project_showcase_image_for_a_modern_sol-0.jpg?w=1875",
    link: "https://sunex-solar-project.onrender.com",
  },
  {
    number: "03",
    name: "EXOYA The Life Style",
    category: "WEB DEVELOPMENT",
    description:
      "A lifestyle-focused e-commerce platform featuring a modern visual identity, thoughtfully designed product presentation, and a smooth shopping experience across the website.",
    year: "2026",
    image:
      "https://cdn.leonardo.ai/users/2cf22bd3-7f70-4f05-bd4b-96e487812259/generations/1f1fb7a9-8272-6480-872d-bf610b486163/lucid-origin_Create_an_exceptionally_luxurious_photorealistic_high-end_lifestyle_campaign_ima-0.jpg?w=1875",
    link: "https://exoya-1.onrender.com",
  },
  {
    number: "04",
    name: "Nivora-Luxury",
    category: "WEB DEVELOPMENT",
    description:
      "A luxury fashion e-commerce experience designed with an elegant visual identity, premium product presentation, and a refined interface that makes online shopping feel effortless.",
    year: "2026",
    image:
      "https://cdn.leonardo.ai/users/2cf22bd3-7f70-4f05-bd4b-96e487812259/generations/1f1fb7bc-9a50-63a0-be82-7c8038f0426a/lucid-origin_Create_an_ultra-premium_photorealistic_luxury_fashion_campaign_image_for_an_excl-0.jpg?w=1875",
    link: "https://nivora-luxury-frontend.onrender.com",
  },
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [slideDirection, setSlideDirection] = useState(1);
  const [slidePhase, setSlidePhase] = useState("idle");

  const activeProject = projects[activeIndex];

  useEffect(() => {
    setImageError(false);
  }, [activeIndex]);

  // Smooth project transition
  useEffect(() => {
    if (slidePhase === "out") {
      const timer = setTimeout(() => {
        setActiveIndex(
          (current) =>
            (current + slideDirection + projects.length) % projects.length,
        );

        setSlidePhase("enter");
      }, 250);

      return () => clearTimeout(timer);
    }

    if (slidePhase === "enter") {
      const timer = setTimeout(() => {
        setSlidePhase("idle");
      }, 20);

      return () => clearTimeout(timer);
    }
  }, [slidePhase, slideDirection]);

  const changeProject = (direction: number) => {
    if (slidePhase !== "idle") return;

    setSlideDirection(direction);
    setSlidePhase("out");
  };

  const getSlideClasses = () => {
    if (slidePhase === "out") {
      return slideDirection === 1
        ? "translate-x-[-35px] opacity-0 transition-all duration-250 ease-in"
        : "translate-x-[35px] opacity-0 transition-all duration-250 ease-in";
    }

    if (slidePhase === "enter") {
      return slideDirection === 1
        ? "translate-x-[35px] opacity-0 transition-none"
        : "translate-x-[-35px] opacity-0 transition-none";
    }

    return "translate-x-0 opacity-100 transition-all duration-500 ease-out";
  };

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#F4F2ED] px-6 py-24 text-[#252525] sm:px-10 md:px-14 lg:px-16 xl:px-20 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        {/* ABOUT HEADER */}

        <div className="mb-16 flex items-center justify-between gap-5 md:mb-24">
          <span className="text-[10px] tracking-[0.18em] text-[#68645D] sm:text-xs">
            02 / ABOUT ME
          </span>

          <span className="text-right text-[10px] tracking-[0.18em] text-[#68645D] sm:text-xs">
            A LITTLE INTRODUCTION
          </span>
        </div>

        {/* ABOUT INTRODUCTION */}

        <div className="mx-auto grid max-w-[1050px] grid-cols-1 gap-6 border-t border-[#302E28]/15 pt-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-12">
          <span className="text-[10px] tracking-[0.18em] text-[#68645D] sm:text-xs">
            WHO I AM
          </span>

          <div>
            <p className="max-w-[760px] text-lg leading-[1.65] tracking-[-0.025em] text-[#45433F] sm:text-xl md:text-2xl">
              I'm a developer who enjoys turning ideas into meaningful digital
              experiences. I bring creativity and technology together to build
              things that look good and work beautifully.
            </p>

            <p className="mt-5 max-w-[650px] text-sm leading-[1.9] text-[#625F58] sm:text-base">
              For me, development is more than writing code. It's about
              understanding ideas, exploring possibilities, and creating
              experiences with purpose and attention to detail.
            </p>
          </div>
        </div>

        {/* SELECTED WORK HEADING */}

        <div className="mb-16 mt-28 border-t border-[#302E28]/15 pt-8 md:mb-20 md:mt-36">
          <div className="flex items-center justify-between gap-5">
            <span className="text-[10px] tracking-[0.18em] text-[#68645D] sm:text-xs">
              03 / SELECTED WORK
            </span>

            <span className="text-[10px] tracking-[0.18em] text-[#68645D] sm:text-xs">
              MY PROJECTS
            </span>
          </div>

          <p className="mt-7 max-w-[480px] text-sm leading-[1.9] text-[#625F58] sm:text-base md:text-lg">
            A collection of digital experiences I've designed and developed with
            creativity, passion and technology.
          </p>
        </div>

        {/* PROJECT SHOWCASE */}

        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-20 xl:gap-28">
          {/* LEFT PROJECT INFORMATION */}

          <div
            className={`min-w-0 px-1 py-5 sm:px-3 lg:pr-4 xl:pr-6 lg:translate-x-16 xl:translate-x-24 ${getSlideClasses()}`}
          >
            <span className="text-[10px] tracking-[0.2em] text-[#68645D] sm:text-xs">
              PROJECT {activeProject.number} / 04
            </span>

            <h2 className="mt-7 max-w-[400px] break-words text-[clamp(2rem,3.5vw,3.5rem)] font-normal uppercase leading-[1.1] tracking-[-0.055em] text-[#45433F]">
              {activeProject.name}
              <span className="text-[#8EA5BB]">.</span>
            </h2>

            <p className="mt-5 text-[10px] tracking-[0.16em] text-[#625F58] sm:text-xs">
              {activeProject.category}
            </p>

            <p className="mt-7 max-w-[360px] text-sm leading-[1.9] text-[#55524C] sm:text-base">
              {activeProject.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[#302E28]/15 pt-5">
              <div>
                <span className="text-[10px] tracking-[0.18em] text-[#68645D]">
                  YEAR
                </span>

                <p className="mt-2 text-sm text-[#45433F]">
                  {activeProject.year}
                </p>
              </div>

              {activeProject.link && (
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[10px] tracking-[0.13em] text-[#45433F] transition-colors hover:text-[#111111] sm:text-xs"
                >
                  VIEW LIVE WEBSITE
                  <span className="text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* RIGHT MONITOR */}

          <div className="mx-auto w-full min-w-0 max-w-[760px] lg:translate-x-3 xl:translate-x-6">
            {/* MONITOR BODY */}

            <div className="rounded-[14px] border border-[#55565A] bg-gradient-to-b from-[#45464A] via-[#292A2E] to-[#17181B] p-[7px] shadow-[0_25px_55px_rgba(0,0,0,0.20)] sm:rounded-[19px] sm:p-[10px]">
              {/* TOP BEZEL */}

              <div className="relative flex h-5 items-center justify-center sm:h-7">
                <span className="absolute left-2 flex gap-1.5 sm:left-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E98278]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5C16B]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#83B78C]" />
                </span>

                <span className="h-[5px] w-[5px] rounded-full bg-[#111214] shadow-inner sm:h-1.5 sm:w-1.5" />

                <span className="absolute right-2 text-[7px] tracking-[0.16em] text-white/35 sm:right-3">
                  DISPLAY
                </span>
              </div>

              {/* MONITOR SCREEN */}

              <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#E9E7E2]">
                <div className={`absolute inset-0 ${getSlideClasses()}`}>
                  {activeProject.image && !imageError ? (
                    <img
                      key={activeProject.image}
                      src={activeProject.image}
                      alt={`${activeProject.name} website preview`}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                      loading="lazy"
                      draggable="false"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#E9E7E2] px-6 text-center">
                      <svg
                        width="34"
                        height="34"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#99958D"
                        strokeWidth="1.2"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="m21 15-5-5L5 21" />
                      </svg>

                      <h3 className="mt-4 text-base font-medium text-[#45433F] sm:text-xl">
                        {imageError
                          ? "Image could not load"
                          : "Project Preview"}
                      </h3>

                      <p className="mt-2 max-w-[250px] text-xs leading-5 text-[#625F58]">
                        {imageError
                          ? "Check the image URL in your project details."
                          : "Add a direct image URL to display your project here."}
                      </p>
                    </div>
                  )}

                  {/* GLASS EFFECT */}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.10] via-transparent to-transparent" />
                </div>

                {/* PREVIOUS ARROW */}

                <button
                  type="button"
                  onClick={() => changeProject(-1)}
                  aria-label="Previous project"
                  disabled={slidePhase !== "idle"}
                  className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-[#302E28] shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-[#302E28] hover:text-white disabled:cursor-wait sm:left-4 sm:h-11 sm:w-11"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                </button>

                {/* NEXT ARROW */}

                <button
                  type="button"
                  onClick={() => changeProject(1)}
                  aria-label="Next project"
                  disabled={slidePhase !== "idle"}
                  className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-[#302E28] shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-[#302E28] hover:text-white disabled:cursor-wait sm:right-4 sm:h-11 sm:w-11"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* BOTTOM BEZEL */}

              <div className="flex h-5 items-center justify-center sm:h-7">
                <span className="text-[7px] tracking-[0.25em] text-white/35">
                  PROJECT DISPLAY
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM INFORMATION */}

        <div className="mt-16 flex items-center justify-between border-t border-[#302E28]/15 pt-5 md:mt-20">
          <span className="text-[10px] tracking-[0.18em] text-[#68645D]">
            DESIGN / DEVELOPMENT
          </span>

          <span className="text-[10px] tracking-[0.18em] text-[#68645D]">
            {activeProject.number} — 04
          </span>
        </div>
      </div>
    </section>
  );
}

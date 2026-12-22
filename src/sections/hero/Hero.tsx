"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      intro
        .from(".hero-top, .hero-side-info", {
          y: 25,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
        })
        .from(
          ".hero-image",
          {
            clipPath: "inset(100% 0 0 0)",
            scale: 1.12,
            duration: 1.3,
          },
          "-=0.5",
        )
        .from(
          ".hero-name-track",
          {
            y: 50,
            opacity: 0,
            duration: 1,
          },
          "-=0.6",
        );

      // Continuous left-moving name slider
      const ticker = gsap.to(".hero-name-track", {
        x: () => {
          const track = document.querySelector(
            ".hero-name-track",
          ) as HTMLElement | null;

          return track ? -(track.scrollWidth / 2) : -500;
        },
        duration: 22,
        ease: "none",
        repeat: -1,
      });

      // Scroll down: left | Scroll up: right
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          ticker.timeScale(self.direction === -1 ? -1 : 1);
        },
      });

      // Portrait parallax
      gsap.to(".hero-image", {
        yPercent: 14,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Side content stays visible while scrolling
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-top">
        <span className="hero-eyebrow">PORTFOLIO / 2026</span>
        <span className="hero-eyebrow">INDEPENDENT DIGITAL CREATOR</span>
      </div>

      <div className="hero-center">
        <div className="hero-image-wrap">
          <div className="hero-image">
            <div className="hero-image-overlay" />
            <span className="image-caption">MAULIK / PORTRAIT</span>
          </div>
        </div>

        <div className="hero-side-info hero-side-left">
          <span className="side-index">01 — LOCATION</span>
          <p>
            CREATING FROM
            <br />
            INDIA
          </p>
          <span className="side-small">AVAILABLE WORLDWIDE</span>
        </div>

        <div className="hero-side-info hero-side-right">
          <span className="side-index">02 — WHAT I DO</span>
          <h2>
            Building
            <br />
            Digital
            <br />
            Experiences<span className="blue-dot">.</span>
          </h2>
          <p>Where creativity meets technology.</p>
        </div>
      </div>

      {/* NAME AT THE BOTTOM OF HERO */}
      <div className="hero-name-window" aria-label="Maulik Prajapati">
        <div className="hero-name-track">
          <span>MAULIK PRAJAPATI</span>
          <span aria-hidden="true">MAULIK PRAJAPATI</span>
        </div>
      </div>

      <div className="hero-bottom">
        <span>DESIGN MINDED / CODE DRIVEN</span>

        <a href="#work" className="hero-explore">
          EXPLORE MY WORLD <span>↘</span>
        </a>

        <span className="hero-scroll">
          SCROLL TO EXPLORE <span>↓</span>
        </span>
      </div>
    </section>
  );
}

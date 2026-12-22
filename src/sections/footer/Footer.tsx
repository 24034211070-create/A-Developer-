"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

const navigation = [
  { number: "01", name: "Home", href: "#home" },
  { number: "02", name: "About", href: "#about" },
  { number: "03", name: "Work", href: "#work" },
  { number: "04", name: "Contact", href: "#contact" },
];

const socialLinks = [
  { name: "GitHub", href: "#" },
  { name: "LinkedIn", href: "#" },
  { name: "Instagram", href: "#" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-top-label", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-section",
          start: "top 85%",
        },
      });

      gsap.from(".footer-content > *", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-content",
          start: "top 90%",
        },
      });

      gsap.from(".footer-bottom", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".footer-bottom",
          start: "top 95%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer-section" ref={footerRef}>
      <div className="footer-main">
        <div className="footer-top-label">
          <span className="footer-status-dot" />
          HAVE A PROJECT IN MIND?
        </div>

        <div className="footer-content">
          <div className="footer-brand-column">
            <a href="#home" className="footer-logo">
              A<span>.</span>DEVELOPER<span>.</span>
            </a>

            <p>
              Building digital experiences with creativity, passion and purpose.
            </p>
          </div>

          <div className="footer-links-column">
            <span className="footer-column-title">NAVIGATION</span>

            <nav className="footer-navigation">
              {navigation.map((item) => (
                <a href={item.href} key={item.number}>
                  <span>{item.number}</span>
                  {item.name}
                  <span className="footer-link-arrow">↗</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-social-column">
            <span className="footer-column-title">SOCIALS</span>

            <div className="footer-social-links">
              {socialLinks.map((item) => (
                <a
                  href={item.href}
                  key={item.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.name}
                  <span>↗</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-contact-column">
            <span className="footer-column-title">GET IN TOUCH</span>

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="footer-email-link"
            >
              Let&apos;s talk
              <span>↗</span>
            </a>

            <p>Have an idea? Let&apos;s make it happen.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MAULIK PRAJAPATI. ALL RIGHTS RESERVED.</p>

          <span className="footer-made-text">
            DESIGNED & DEVELOPED WITH PASSION
          </span>

          <button
            className="footer-back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            BACK TO TOP <span>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useRef, useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "./Contact.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PROJECT_TYPES = [
  "Full Website",
  "Next.js Web App",
  "GSAP / UI Animation",
  "Freelance / Contract",
];

type FormStatus = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  // Apna actual email address baad mein yahan add karna.
  const YOUR_EMAIL = "";

  useGSAP(
    () => {
      gsap.from(".contact-reveal", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".contact-heading-line", {
        yPercent: 110,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: containerRef },
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
      "--mouse-x",
      `${e.clientX - rect.left}px`,
    );

    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const handleCopyEmail = async () => {
    if (!YOUR_EMAIL) return;

    try {
      await navigator.clipboard.writeText(YOUR_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          service,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      setService(PROJECT_TYPES[0]);
    } catch (error: unknown) {
      setStatus("error");

      setErrorMsg(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <section id="contact" ref={containerRef} className="contact-section">
      <div className="contact-container">
        {/* Section Heading */}
        <div className="contact-header">
          <div className="contact-eyebrow contact-reveal">
            <span className="contact-eyebrow-dot" />
            GET IN TOUCH
          </div>

          <h2 className="contact-heading">
            <span className="contact-heading-mask">
              <span className="contact-heading-line">
                LET&apos;S BUILD SOMETHING
              </span>
            </span>

            <span className="contact-heading-mask">
              <span className="contact-heading-line contact-heading-accent">
                UNFORGETTABLE.
              </span>
            </span>
          </h2>

          <p className="contact-intro contact-reveal">
            Have an idea, a project, or an opportunity in mind? Let&apos;s
            connect and turn it into something meaningful.
          </p>
        </div>

        {/* Main Contact Layout */}
        <div className="contact-grid">
          {/* Left Information */}
          <div className="contact-info">
            {/* Availability Card */}
            <div className="contact-info-card contact-reveal">
              <span className="contact-card-label">
                <span className="contact-status-dot" />
                LET&apos;S CONNECT
              </span>

              <h3>Have something in mind?</h3>

              <p>
                I&apos;m always interested in discussing creative ideas, web
                development projects, and new opportunities.
              </p>
            </div>

            {/* Email Card */}
            <div className="contact-info-card contact-email-card contact-reveal">
              <span className="contact-card-label">DIRECT EMAIL</span>

              <div className="contact-email-row">
                <span className="contact-email-value">
                  {YOUR_EMAIL || "Add your email address"}
                </span>

                <button
                  type="button"
                  className="contact-copy-button"
                  onClick={handleCopyEmail}
                  disabled={!YOUR_EMAIL}
                  aria-label="Copy email address"
                  title={
                    YOUR_EMAIL ? "Copy email" : "Add your email address first"
                  }
                >
                  {copied ? "COPIED ✓" : "COPY ↗"}
                </button>
              </div>
            </div>

            {/* Location / Status Card */}
            <div className="contact-info-card contact-meta-card contact-reveal">
              <span className="contact-card-label">QUICK DETAILS</span>

              <div className="contact-meta-row">
                <span>01</span>
                <p>Creative Development</p>
              </div>

              <div className="contact-meta-row">
                <span>02</span>
                <p>Frontend & Fullstack Projects</p>
              </div>

              <div className="contact-meta-row">
                <span>03</span>
                <p>Remote Collaboration</p>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div
            className="contact-form-card contact-reveal"
            onMouseMove={handleMouseMove}
          >
            <div className="contact-form-spotlight" />

            {status === "sent" ? (
              <div className="contact-success">
                <div className="contact-success-icon">✓</div>

                <span className="contact-card-label">MESSAGE DELIVERED</span>

                <h3>THANK YOU!</h3>

                <p>
                  Your message has been sent successfully. I&apos;ll get back to
                  you as soon as possible.
                </p>

                <button
                  type="button"
                  className="contact-submit-button"
                  onClick={() => setStatus("idle")}
                >
                  SEND ANOTHER MESSAGE <span>↗</span>
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-top">
                  <div>
                    <span className="contact-card-label">
                      START A CONVERSATION
                    </span>

                    <h3>Tell me about your project.</h3>
                  </div>

                  <span className="contact-form-number">01 / 04</span>
                </div>

                {/* Project Type */}
                <div className="contact-field">
                  <label>WHAT ARE WE BUILDING?</label>

                  <div className="contact-project-options">
                    {PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        className={`contact-project-pill ${
                          service === type ? "active" : ""
                        }`}
                        onClick={() => setService(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name and Email */}
                <div className="contact-input-grid">
                  <div className="contact-field">
                    <label htmlFor="contact-name">YOUR NAME *</label>

                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">YOUR EMAIL *</label>

                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="contact-field">
                  <label htmlFor="contact-message">YOUR MESSAGE *</label>

                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about your idea, project or opportunity..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                {/* Error Message */}
                {status === "error" && (
                  <p className="contact-error" role="alert">
                    {errorMsg}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="contact-submit-button"
                  disabled={status === "sending"}
                >
                  <span>
                    {status === "sending"
                      ? "SENDING MESSAGE..."
                      : "SEND MESSAGE"}
                  </span>

                  <span className="contact-submit-arrow">
                    {status === "sending" ? "..." : "↗"}
                  </span>
                </button>

                <p className="contact-form-note">
                  * Required fields. Your message will be sent directly.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Message */}
        <div className="contact-bottom contact-reveal">
          <span>HAVE A GREAT IDEA?</span>
          <span>LET&apos;S MAKE IT REAL. ↗</span>
        </div>
      </div>
    </section>
  );
}

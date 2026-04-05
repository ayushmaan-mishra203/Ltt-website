"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section"
      id="about"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="section-inner" ref={ref}>
        <div
          className="section-header"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="section-label">About</div>
          <h2 className="section-title">The Story Behind the Lens</h2>
          <p className="section-description">
            Real journeys, real experiences — captured and shared to inspire
            your next adventure.
          </p>
        </div>

        <div className="about-grid">
          <div
            className="about-content"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 200ms",
            }}
          >
            <h3>Passion for Exploration, Love for Storytelling</h3>
            <p>
              Leisure Travel Tourism is a YouTube channel by Vihang, dedicated
              to exploring new places and sharing authentic travel experiences.
              From bustling cities to serene landscapes, every video captures
              the essence of discovery.
            </p>
            <p>
              Beyond travel, the channel explores diverse fields including
              lifestyle, healthcare &amp; wellness, education, social awareness,
              and the evolving world of technology — all woven together through
              engaging vlogs and cinematic storytelling.
            </p>

            <div className="about-stats">
              <div
                className="stat-item"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease 400ms",
                }}
              >
                <div className="stat-number">🎬</div>
                <div className="stat-label">Travel Vlogs</div>
              </div>
              <div
                className="stat-item"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease 500ms",
                }}
              >
                <div className="stat-number">🌍</div>
                <div className="stat-label">Destinations</div>
              </div>
              <div
                className="stat-item"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease 600ms",
                }}
              >
                <div className="stat-number">❤️</div>
                <div className="stat-label">Community</div>
              </div>
            </div>
          </div>

          <div
            className="about-visual"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0) scale(1)" : "translateX(30px) scale(0.95)",
              transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 300ms",
            }}
          >
            <div className="about-visual-card">
              <div className="about-visual-emoji animate-float">✈️</div>
              <p className="about-visual-text">
                Every journey tells a story
              </p>
              <p className="about-visual-subtext">
                Subscribe for new adventures every week
              </p>
              <a
                href="https://www.youtube.com/@LeisureTravelTourism-Vihang?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "24px",
                  padding: "12px 28px",
                  background: "#ff0000",
                  color: "#ffffff",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  borderRadius: "var(--radius-full)",
                  transition: "all var(--transition-base)",
                }}
                id="subscribe-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Subscribe
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

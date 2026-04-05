"use client";

import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.15) {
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
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

const navItems = [
  {
    label: "Main Channel",
    desc: "Home of all content",
    url: "https://www.youtube.com/@LeisureTravelTourism-Vihang",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: "Videos",
    desc: "All travel vlogs",
    url: "https://www.youtube.com/@LeisureTravelTourism-Vihang/videos",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    ),
  },
  {
    label: "Playlists",
    desc: "Curated journeys",
    url: "https://www.youtube.com/@LeisureTravelTourism-Vihang/playlists",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
  },
  {
    label: "Shorts",
    desc: "Quick glimpses",
    url: "https://www.youtube.com/@LeisureTravelTourism-Vihang/shorts",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="2" width="10" height="20" rx="3" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    label: "Community",
    desc: "Join the conversation",
    url: "https://www.youtube.com/@LeisureTravelTourism-Vihang/community",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default function ExploreSection() {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section
      className="section"
      id="explore"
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
          <div className="section-label">Navigate</div>
          <h2 className="section-title">Explore the Channel</h2>
          <p className="section-description">
            Jump into any section of Leisure Travel Tourism — from full vlogs
            to quick shorts and community posts.
          </p>
        </div>

        <div className="nav-cards-grid stagger-children">
          {navItems.map((item, i) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-card"
              id={`nav-card-${item.label.toLowerCase().replace(/\s/g, "-")}`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 100}ms`,
              }}
            >
              <div className="nav-card-icon">{item.icon}</div>
              <span className="nav-card-label">{item.label}</span>
              <span className="nav-card-desc">{item.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const videos = [
  {
    id: "P91McqpEHKM",
    title: "UP Trip Vlog | Ayodhya & Lucknow Travel Experience",
    meta: "Travel Vlog • India",
  },
  {
    id: "x6-V16z4cs8",
    title: "Visiting Shalimar Mall, Lucknow | Winters 2025-26",
    meta: "City Explore • Lucknow",
  },
  {
    id: "iBc03xn1McU",
    title: "Visiting Phoenix Palassio, Lucknow | New Year 2026",
    meta: "City Explore • Lucknow",
  },
];

export default function VideosSection() {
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
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="videos">
      <div className="section-inner" ref={ref}>
        <div
          className="section-header"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="section-label">Watch</div>
          <h2 className="section-title">Featured Videos</h2>
          <p className="section-description">
            Dive into our latest travel vlogs and discover new destinations,
            cultures, and experiences through cinematic journeys.
          </p>
        </div>

        <div className="videos-grid">
          {videos.map((video, i) => (
            <div
              key={video.id}
              className="video-card"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 120}ms`,
              }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
              <div className="video-card-info">
                <h3 className="video-card-title">{video.title}</h3>
                <p className="video-card-meta">{video.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

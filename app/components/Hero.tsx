import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <Image
          src="/hero-bg.png"
          alt="Scenic mountain road at golden hour"
          fill
          priority
          style={{ objectFit: "cover" }}
          sizes="100vw"
        />
      </div>
      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-badge animate-hero-text" style={{ animationDelay: "200ms" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          Travel &amp; Adventure Channel
        </div>

        <h1 className="hero-title animate-hero-text" style={{ animationDelay: "400ms" }}>
          Explore the World with{" "}
          <em>Leisure Travel Tourism</em>
        </h1>

        <p className="hero-subtitle animate-hero-text" style={{ animationDelay: "600ms" }}>
          Vlogs, journeys, and real travel experiences — discover breathtaking
          destinations through cinematic storytelling
        </p>

        <div className="animate-hero-text" style={{ animationDelay: "800ms" }}>
          <a
            href="https://www.youtube.com/@LeisureTravelTourism-Vihang"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta"
            id="hero-cta"
          >
            Visit YouTube Channel
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <a href="#explore" aria-label="Scroll down">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </a>
      </div>
    </section>
  );
}

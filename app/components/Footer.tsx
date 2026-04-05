export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>
              Leisure Travel <span>Tourism</span>
            </h3>
            <p>
              Exploring the world one journey at a time. Real travel stories,
              cinematic vlogs, and authentic experiences.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-links-group">
              <h4>Channel</h4>
              <ul>
                <li>
                  <a
                    href="https://www.youtube.com/@LeisureTravelTourism-Vihang"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Main Channel
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@LeisureTravelTourism-Vihang/videos"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    All Videos
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@LeisureTravelTourism-Vihang/playlists"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Playlists
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@LeisureTravelTourism-Vihang/shorts"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Shorts
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-links-group">
              <h4>Connect</h4>
              <ul>
                <li>
                  <a
                    href="https://www.youtube.com/@LeisureTravelTourism-Vihang/community"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Community
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@LeisureTravelTourism-Vihang/about"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    About Channel
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@LeisureTravelTourism-Vihang?sub_confirmation=1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Subscribe
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Leisure Travel Tourism. All rights reserved.</p>

          <div className="footer-socials">
            <a
              href="https://www.youtube.com/@LeisureTravelTourism-Vihang"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="YouTube"
              id="footer-youtube-link"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

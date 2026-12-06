import { useState } from "react";
import { siteConfig } from "../data/siteConfig.js";
import { assetUrl } from "../utils/url.js";

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">{siteConfig.heroEyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {siteConfig.heroTitle}
          </h1>
          <p className="hero__text">{siteConfig.heroText}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              See My Work
            </a>
            <a className="btn btn--secondary" href="#contact">
              Hire Me
            </a>
          </div>
        </div>

        <div className="hero__portrait">
          {imageFailed ? (
            <div className="portrait portrait--placeholder" role="img" aria-label="Chima Kenneth profile placeholder">
              <span>CK</span>
            </div>
          ) : (
            <div className="portrait">
              <img
                src={assetUrl(siteConfig.profileImage)}
                alt="Portrait of Chima Kenneth"
                width="640"
                height="640"
                onError={() => setImageFailed(true)}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

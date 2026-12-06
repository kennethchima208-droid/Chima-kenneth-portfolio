import { FiArrowUp } from "react-icons/fi";
import { siteConfig } from "../data/siteConfig.js";
import { socialIcons } from "../utils/socialIcons.js";
import { activeSocialLinks } from "./SocialLinks.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div>
            <p className="site-footer__name">CHIMA KENNETH</p>
            <p className="site-footer__role">{siteConfig.role}</p>
          </div>

          {activeSocialLinks.length > 0 && (
            <ul className="footer-social" aria-label="Social media">
              {activeSocialLinks.map(({ id, name, url }) => {
                const { Icon } = socialIcons[id];
                return (
                  <li key={id}>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`}>
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {year} Chima Kenneth. All rights reserved.</p>
          <a className="back-to-top" href="#home">
            Back to top <FiArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

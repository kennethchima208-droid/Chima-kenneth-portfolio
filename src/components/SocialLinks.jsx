import { FiChevronRight } from "react-icons/fi";
import { socialLinks } from "../data/socialLinks.js";
import { socialIcons } from "../utils/socialIcons.js";
import { isValidUrl } from "../utils/url.js";

// Only platforms with a valid URL are shown.
export const activeSocialLinks = socialLinks.filter((link) => isValidUrl(link.url) && socialIcons[link.id]);

export default function SocialLinks() {
  return (
    <section id="socials" className="section section--bordered" aria-labelledby="socials-title">
      <div className="container">
        <h2 id="socials-title" className="section__title">
          Find me online
        </h2>

        {activeSocialLinks.length > 0 ? (
          <ul className="social-card">
            {activeSocialLinks.map(({ id, name, url }) => {
              const { Icon, color } = socialIcons[id];
              return (
                <li key={id}>
                  <a className="social-row" href={url} target="_blank" rel="noopener noreferrer">
                    <span className="social-row__icon">
                      <Icon size={20} color={color} aria-hidden="true" />
                    </span>
                    <span className="social-row__name">
                      {name}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </span>
                    <FiChevronRight className="social-row__arrow" size={18} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="empty-state empty-state--section">
            <p>My profile links will appear here soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}

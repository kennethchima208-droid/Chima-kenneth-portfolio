import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "./Logo.jsx";
import { siteConfig } from "../data/siteConfig.js";

const SECTION_IDS = siteConfig.navLinks.map((link) => link.href.slice(1));

// Highlights the nav link of the section currently in view.
function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const close = () => setOpen(false);

  // Close the mobile menu with Escape, or when the window becomes wide.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 860 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-header__brand" href="#home" onClick={close} aria-label="Chima Kenneth, go to top">
          <Logo />
        </a>

        <nav className="nav-desktop" aria-label="Main">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={active === link.href.slice(1) ? "true" : undefined}
            >
              {link.label}
            </a>
          ))}
          <a className="btn btn--primary btn--sm" href="#contact">
            Hire Me
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="mobile-menu__inner">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-menu__link"
                  onClick={close}
                  aria-current={active === link.href.slice(1) ? "true" : undefined}
                >
                  {link.label}
                </a>
              ))}
              <a className="btn btn--primary btn--block" href="#contact" onClick={close}>
                Hire Me
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

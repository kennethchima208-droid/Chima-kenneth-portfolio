import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SocialLinks from "./components/SocialLinks.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <SocialLinks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

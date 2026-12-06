// General website text and settings. Edit the wording here.
export const siteConfig = {
  name: "Chima Kenneth",
  role: "Frontend Developer | Web Developer",

  heroEyebrow: "Frontend Developer & Web Developer",
  heroTitle: "I build modern digital experiences for the web.",
  heroText:
    "I'm Chima Kenneth, a web developer with 2+ years of experience creating responsive websites and interactive web experiences using modern technologies.",

  // Put your photo at public/images/profile.jpg (same file name).
  profileImage: "/images/profile.jpg",

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "Find Me Online", href: "#socials" },
    { label: "Contact", href: "#contact" },
  ],

  // Comes from your .env file. Leave it empty until you create a Formspree form.
  formEndpoint: (import.meta.env.VITE_FORMSPREE_ENDPOINT || "").trim(),
};

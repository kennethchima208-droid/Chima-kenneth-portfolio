# Chima Kenneth: Portfolio

A clean, single-page developer portfolio built with React and Vite. It has a burgundy and white design, a latest-three project showcase with an "All Projects" popup, a "Find me online" links card, and a contact form powered by Formspree. There is no backend and no database.

---

## 1. Technologies used

- React 18 + JavaScript (no TypeScript)
- Vite (development server and build tool)
- HTML5 and CSS3 (plain CSS files, no UI framework)
- React Icons (technology and social icons)
- Motion for React (only the mobile menu, the popup and the project-card fade-in)
- Formspree (contact form delivery)

## 2. Features

- One page with smooth scrolling and a sticky header (headings are never hidden under it)
- Responsive layout from 320px phones to large desktops, with a mobile menu
- Hero with a circular profile photo (and a "CK" placeholder if the photo is missing)
- Projects managed from a single file, newest three shown, all of them in a popup
- Missing project screenshots show a neat fallback instead of a broken image
- Social links that only appear when you fill in a real URL
- Contact form with validation, loading state, success and error messages, a honeypot spam trap, and double-submit protection
- Respects "reduced motion" settings; keyboard friendly; accessible labels

> **Honest note about spam protection:** the honeypot field is a basic filter. Because this site has no server of its own, Formspree's own spam filtering is what does the real work.

## 3. Folder structure

```
chima-kenneth-portfolio/
├── public/
│   ├── images/
│   │   ├── profile.jpg        <- YOUR photo goes here (you add this)
│   │   └── projects/          <- YOUR project screenshots go here
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/            Navbar, Hero, ProjectCard, ProjectsSection,
│   │                          AllProjectsModal, SocialLinks, Contact, Footer ...
│   ├── data/
│   │   ├── projects.js        <- ADD PROJECTS HERE
│   │   ├── socialLinks.js     <- ADD SOCIAL LINKS HERE
│   │   └── siteConfig.js      <- main text (headline, nav labels)
│   ├── styles/                global.css, components.css, responsive.css
│   ├── utils/                 small helpers (link checking, icons)
│   ├── App.jsx
│   └── main.jsx
├── .env.example               <- copy to .env for the contact form
├── index.html                 <- page title, description, social preview tags
└── package.json
```

## 4. Install dependencies

You need [Node.js](https://nodejs.org) (version 18 or newer). In a terminal, inside this folder:

```bash
npm ci --include=dev
```

Run this from a fresh checkout before building locally or deploying with the Netlify CLI. Vite is a development dependency, so it must be installed to build the site.

## 5. Run it locally

```bash
npm run dev
```

Open the address it prints (usually http://localhost:5173). The page refreshes whenever you save a file.

## 6. Build for production

```bash
npm run build
```

This creates a `dist/` folder, which is the finished website. To preview it:

```bash
npm run preview
```

---

## HOW TO ADD A NEW PROJECT

You only ever edit **one file**: `src/data/projects.js`.

**Step 1. Add your screenshot.**
Copy the picture into `public/images/projects/`. Example: `public/images/projects/my-shop.png`.
Tips: use a PNG, JPG or WebP, about 1280px wide, ideally under 300 KB. Landscape screenshots (16:10) look best.

**Step 2. Open `src/data/projects.js`.**

**Step 3. Copy the template** from the comment at the top of the file:

```js
{
  id: "my-project",
  title: "Project Name",
  description: "One or two sentences about the project.",
  image: "/images/projects/my-project.png",
  technologies: ["HTML", "CSS", "JavaScript"],
  liveUrl: "https://example.com",
  githubUrl: "",
  date: "2026-11-25",
},
```

**Step 4. Paste it between the square brackets** of the `projects` array, then change the values:

```js
export const projects = [
  {
    id: "my-shop",
    title: "My Shop",
    description: "A responsive online shop landing page.",
    image: "/images/projects/my-shop.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://my-shop.example.com",
    githubUrl: "https://github.com/your-username/my-shop",
    date: "2026-11-25",
  },
  // next project goes here, after a comma
];
```

**Step 5. Save.** The new project appears automatically.

Good to know:

- `id` must be unique for each project.
- `date` uses the format `YYYY-MM-DD`. The **three newest dates** show on the page; the rest appear under **All Projects**.
- Leave `liveUrl` or `githubUrl` as `""` if you don't have one. No broken link is created.
- The image path always starts with `/images/projects/` and must match the real file name (capital letters matter on the web).
- Always put a **comma** after each project's closing `}`.
- You never need to edit `ProjectCard.jsx`.

## Replace the profile picture

Copy your photo to `public/images/profile.jpg` (same name, replacing the old one if any). A square photo about 640x640px works best. If the file is missing, the site shows a "CK" placeholder.

## Update social media links

Open `src/data/socialLinks.js` and paste your profile address between the quotes:

```js
{ id: "github", name: "GitHub", url: "https://github.com/your-username" },
```

Platforms left as `""` stay hidden. They also appear in the footer automatically.

## Configure the contact form (Formspree)

Until you do this, the form shows a message saying it isn't connected; it never pretends to send.

1. Create a free account at <https://formspree.io>.
2. Click **New Form**, give it a name, and enter the email address where you want to receive messages.
3. Copy the form URL. It looks like `https://formspree.io/f/abcdwxyz`.
4. In this project, copy `.env.example` to a new file called `.env`.
5. Paste the URL after the `=`:
   ```
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz
   ```
6. Stop and restart `npm run dev`, then send a test message. Formspree may ask you to confirm your email the first time.

When you deploy, add the same variable in your host's settings (see below), because `.env` is not uploaded to Git on purpose.

The Formspree URL is a public form address, not a secret password. Never put private API keys in this project, since everything in a frontend site is visible to visitors.

## Deploy the website

Any static host works. Two easy options:

**Netlify or Vercel (recommended for beginners)**
1. Push this project to a GitHub repository.
2. In Netlify or Vercel choose **Add new project / Import from Git** and select the repository.
3. Build command: `npm run build`. Output folder: `dist`.
4. Add the environment variable `VITE_FORMSPREE_ENDPOINT` in the project settings.
5. Deploy.

**Cloudflare Pages / GitHub Pages** also work with the same build command and output folder.

After deploying, replace `YOUR-DOMAIN.com` in `public/sitemap.xml` with your real address, and uncomment the `Sitemap:` line in `public/robots.txt`. You can also add an `og:url` and a preview image tag in `index.html`.

## Keeping the site safe to edit

- Only edit `projects.js`, `socialLinks.js`, `siteConfig.js`, and the images in `public/`.
- After each edit, check the terminal running `npm run dev`. If you made a typo (missing comma or quote), it shows the line number.
- Use Git. Commit before big changes so you can always go back.
- Run `npm run build` before deploying to make sure everything compiles.

## Notes

- The favicon is `public/favicon.svg` (a CK monogram) rather than a `.ico` file; every modern browser supports it.
- The design takes structural inspiration from the reference site, but all branding, text and images here are original.

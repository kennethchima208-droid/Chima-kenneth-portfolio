/*
  ============================================================
  YOUR PROJECTS LIVE HERE  (this is the only file you edit)
  ============================================================

  The website shows the 3 NEWEST projects (by "date") in the main section.
  "All Projects" opens a popup with every project in this list.

  HOW TO ADD A PROJECT
  1. Copy the template below (everything from the "{" to the "},").
  2. Paste it inside the [ ] brackets of the `projects` array.
  3. Change the values. Put commas between projects.
  4. Save the file. The site updates by itself.

  TEMPLATE (copy this):

  {
    id: "my-project",                       // unique, lowercase, no spaces
    title: "Project Name",
    description: "One or two sentences about the project.",
    image: "/images/projects/my-project.png", // file inside public/images/projects/
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://example.com",         // "" if there is no live site
    githubUrl: "",                          // "" if there is no GitHub link
    date: "2026-11-25",                     // YYYY-MM-DD, newest shows first
  },

  Known technology names that get an icon: HTML, CSS, JavaScript, React,
  Node.js, Python, PHP, Django, FastAPI, Next.js, Tailwind, Vite, MongoDB,
  MySQL, PostgreSQL, Express, Firebase, Supabase, Git, GitHub, Bootstrap,
  Sass, Figma, WordPress, Laravel, Vue. Any other name still shows as a label.
*/

export const projects = [
   {
    id: "my-project",                       
    title: "Focageo Technologies Ltd",
    description: "Developed a responsive website for Focageo Technology, a Lagos-based supplier of surveying, mapping and geospatial equipment. The website helps surveyors and engineers explore available equipment, view product details and request price quotations, making it easier to find the right tools for their projects.",
    image: "public/images/projects/P1.jpeg", 
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    liveUrl: "https://focageo.com",         
    githubUrl: "",                        
    date: "",                     
  },
   {
    id: "my-project2",                       
    title: "Focamark Geospatial",
    description: "Designed and developed a modern, responsive corporate website for Focamark Geospatial, a Lagos-based surveying and geospatial solutions company. The website showcases its professional services, including land surveying, 3D laser scanning, drone photogrammetry, Scan-to-BIM and GIS, helping potential clients understand its expertise and easily request project quotations.",
    image: "public/images/projects/p2.jpeg", 
    technologies: ["HTML", "CSS", "JavaScript", "bootstrap"],
    liveUrl: "https:focamarkgeo.com",         
    githubUrl: "",                          // "" if there is no GitHub link
    date: "",                     // YYYY-MM-DD, newest shows first
  },
];

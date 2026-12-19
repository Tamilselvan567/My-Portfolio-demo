/* ==================================================================
   STEP 2: EDIT YOUR DATA HERE. Everything on the page comes from this.
   Keep the quotes "" and commas , exactly as they are.
   ================================================================== */
const DATA = {

  name: "Your Name",
  pageTitle: "My Portfolio",           // browser tab title

  hero: {
    title: "Hi, I'm Your Name. I build for the web.",
    text:  "Front-end developer who turns ideas into clean, fast and responsive websites."
  },

  about: "Write 2 to 4 sentences about yourself here: where you study or work, what you enjoy building, and what you are looking for (internship, job, freelance).",

  /* SKILLS: add or remove groups and skills. level is 0 to 100. */
  skills: [
    { group: "Front-end", items: [
      { name: "HTML",       level: 90 },
      { name: "CSS",        level: 85 },
      { name: "JavaScript", level: 75 }
    ]},
    { group: "Tools", items: [
      { name: "Git & GitHub",  level: 70 },
      { name: "VS Code",       level: 90 },
      { name: "Responsive design", level: 80 }
    ]},
    { group: "Soft skills", items: [
      { name: "Problem solving", level: 80 },
      { name: "Teamwork",        level: 85 }
    ]}
  ],

  /* PROJECTS: copy one { ... }, block to add another.
     image: put a file path like "images/shop.png", or leave "" to show a colored initial.
     tags:  these also become the filter buttons.
     live / code: links. Leave "" to hide a link. */
  projects: [
    {
      title: "Project One",
      description: "A short description: what it does, who it is for, and what you learned.",
      image: "",
      tags: ["HTML", "CSS", "JavaScript"],
      live: "https://example.com",
      code: "https://github.com/yourname/project-one"
    },
    {
      title: "Project Two",
      description: "Describe a second project here. Mention one problem you solved.",
      image: "",
      tags: ["HTML", "CSS"],
      live: "",
      code: "https://github.com/yourname/project-two"
    },
    {
      title: "Project Three",
      description: "Another project, for example a to-do app, weather app or landing page.",
      image: "",
      tags: ["JavaScript"],
      live: "https://example.com",
      code: ""
    }
  ],

  contact: {
    text: "I'm open to internships, jobs and freelance work. Send me a message and I'll reply soon.",
    email: "you@example.com",
    links: [
      { label: "GitHub",   url: "https://github.com/yourname" },
      { label: "LinkedIn", url: "https://linkedin.com/in/yourname" }
    ]
  }
};

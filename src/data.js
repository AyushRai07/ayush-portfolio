export const profile = {
  name: "Ayush Rai",
  role: "Associate Software Developer",
  tagline: "I build fast, reliable web apps that clients actually trust.",
  bio: [
    "I'm Ayush, a Full Stack Developer who enjoys turning ideas into fast, intuitive, and scalable web experiences. I primarily work with the MERN stack, but I'm always exploring new technologies and building projects that push me to grow.",
    "Outside of coding, you'll usually find me following the latest tech, playing or watching sports, challenging friends to a game of chess, or diving into a great story. I believe great software is built with equal parts curiosity, creativity, and attention to detail.",
  ],
  statuses: [
    '"Available for freelance"',
    '"Open to new projects"',
    '"Currently accepting clients"',
  ],
};

export const links = {
  email: "ayushrai2814@gmail.com",
  resume: "/Ayush_Rai_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/ayushrai03/",
  github: "https://github.com/AyushRai07",
  upwork: "https://www.upwork.com/freelancers/~01af985c16553ca587",
  chess: "https://www.chess.com/member/ayushrai1223",
};

export const stats = [
  { label: "Years Experience", value: 2, prefix: "", suffix: "+" },
  { label: "Projects Shipped", value: 12, prefix: "", suffix: "+" },
  { label: "Happy Clients", value: 8, prefix: "", suffix: "+" },
  { label: "Avg Response Time", value: 4, prefix: "< ", suffix: " hrs" },
];

export const about = {
  photo: "/ayush-photo.png",
};

export const experience = [
  {
    logo:"/bl-logo.png",
    range: "Jan 2026 - Present",
    title: "Full Stack Developer",
    company: "Bharatlogic Advisory Services LLP",
    companyLink: "https://bharatlogic.com/",
    desc: "Developing scalable web applications and custom solutions for clients, collaborating across the full development lifecycle from planning and implementation to deployment while ensuring clean code, performance, and maintainability.",
  },
  {
    logo:"/bl-logo.png",
    range: "July 2025 - Jan 2026",
    title: "Graduate Engineering Trainee",
    company: "Bharatlogic Advisory Services LLP",
    companyLink: "https://bharatlogic.com/",
    desc: "Worked alongside senior developers to build and enhance full-stack applications, gaining hands-on experience in modern web technologies, debugging, API development, and delivering features in an agile environment.",
  },
  {
    logo:"/byteoski-logo.svg",
    range: "Jan 2025 - June 2025",
    title: "Web Developer Intern",
    company: "Byteoski Developers",
    companyLink: "https://byteoski.com/",
    desc: "Assisted in developing responsive websites, implementing UI components, fixing bugs, and optimizing user experience while strengthening fundamentals of frontend development and collaborative workflows.",
  },
];

export const education = [
  {
    range: "2022 - 2026",
    title: "Bachelor of Technology (Information Technology)",
    school: "Gulzar Group of Institutions",
    schoolLink: "https://ggi.ac.in/",
    desc: "Built a strong foundation in computer science, data structures & algorithms, databases, networking, and software development while actively participating in hackathons, technical communities, sports, and campus events as a GDG core member.",
  },
  {
    range: "2020 - 2022",
    title: "Higher Secondary Education (PCM + Computer Science)",
    school: "Atam Public Sr. Sec. School",
    schoolLink: "https://atamschoolldh.com/",
    desc: "Studied Physics, Chemistry, Mathematics, and Computer Science while actively participating in school communities, extracurricular activities, and various sports.",
  },
];

export const stack = ["React", "TypeScript", "Node.js"];
export const stackAlt = ["MongoDB", "Express", "Tailwind"];

export const marqueeItems = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "WordPress",
  "AI-Assisted Coding",
  "REST APIs",
  "Git",
];

export const services = [
  {
    fn: "buildFullStackApp()",
    title: "Full-Stack Web Apps",
    desc: "End-to-end builds - frontend, backend, database and deployment, wired together and production-ready.",
  },
  {
    fn: "buildFrontend()",
    title: "Frontend Development",
    desc: "Fast, responsive interfaces in React - pixel-accurate from your designs, or built from scratch.",
  },
  {
    fn: "buildAPI()",
    title: "Backend & APIs",
    desc: "Node/Express APIs, database design, auth, and integrations that your frontend can rely on.",
  },
  {
    fn: "buildLandingPage()",
    title: "Landing Pages",
    desc: "High-converting, fast-loading pages built to turn visitors into leads.",
  },
  {
    fn: "buildBusinessSite()",
    title: "Custom Business Websites",
    desc: "Tailored websites that represent your brand and scale with your business.",
  },
  {
    fn: "buildPortfolio()",
    title: "Portfolio Websites",
    desc: "Clean, personal sites that showcase your work and get you noticed.",
  },
];

export const technologies = [
  {
    category: "Frontend",
    items: [
      { name: "HTML", logo: "/tech/html.svg" },
      { name: "CSS", logo: "/tech/css.svg" },
      { name: "JavaScript", logo: "/tech/javascript.svg" },
      { name: "TypeScript", logo: "/tech/typescript.svg" },
      { name: "React", logo: "/tech/react.svg" },
      { name: "Next.js", logo: "/tech/next.svg" },
      { name: "Angular", logo: "/tech/angular.svg" },
      { name: "Tailwind CSS", logo: "/tech/tailwind.svg" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", logo: "/tech/node.svg" },
      { name: "Express.js", logo: "/tech/express.svg" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", logo: "/tech/mongo.svg" },
      { name: "MySQL", logo: "/tech/mysql.svg" },
      { name: "PostgreSQL", logo: "/tech/postgresql.svg" },
    ],
  },
  {
    category: "CMS",
    items: [
      { name: "WordPress", logo: "/tech/wordpress.svg" },
    ],
  },
];

export const projects = [
  {
    icon: "▲",
    tag: "Client Project",
    title: "Simplilearn Learning Platform",
    desc: "Engineered a modern educational platform interface using React and Tailwind CSS, emphasizing responsive design, reusable components, and a polished user experience inspired by large-scale production applications.",
    tags: ["React", "Next.js", "Tailwind CSS"],
    link: "https://www.simplilearn.com/",
    image: "/simplilearn-cover.png", // TODO: add project image
  },
  {
    icon: "◆",
    tag: "Frontend Concept",
    title: "Casa Terra",
    desc: "Designed and developed a premium furniture brand landing page to showcase modern frontend craftsmanship. Focused on elegant UI, responsive layouts, smooth interactions, and pixel-perfect implementation using reusable React components.",
    tags: ["React", "Tailwind CSS", "Responsive UI"],
    link: "https://casa-terra.vercel.app/",
    image: "/casaterra-cover.png",
  },
];

export const process = [
  {
    hash: "#0001",
    title: "Discovery & scope",
    desc: "We talk through the goal, constraints and timeline, and I scope the build into clear milestones.",
  },
  {
    hash: "#0002",
    title: "Plan & architecture",
    desc: "I lay out the stack, data model and structure before writing a line of feature code.",
  },
  {
    hash: "#0003",
    title: "Build in the open",
    desc: 'Regular check-ins and staging links so you\'re never waiting in the dark for a "final reveal."',
  },
  {
    hash: "#0004",
    title: "Ship & support",
    desc: "Deploy, handover, and a support window to fix anything that comes up post-launch.",
  },
];

export const testimonials = [
  {
    prNumber: "#142",
    quote:
      "Ayush picked up our requirements fast and delivered a clean, working build well before the deadline. Communication throughout was clear and proactive.",
    // name: "Client Name",
    // role: "Role, Company",
  },
  {
    prNumber: "#98",
    quote:
      "Great problem-solver, not just a coder - took a rough idea and shaped it into something that actually worked for our users.",
    // name: "Client Name",
    // role: "Role, Company",
  },
  {
    prNumber: "#76",
    quote:
      "Reliable and easy to work with. Explained trade-offs clearly and always kept us in the loop on progress.",
    // name: "Client Name",
    // role: "Role, Company",
  },
  {
    prNumber: "#63",
    quote:
      "Turned around revisions quickly without losing quality. Felt like working with someone who actually cared about the outcome.",
    // name: "Client Name",
    // role: "Role, Company",
  },
  {
    prNumber: "#51",
    quote:
      "Solid technical instincts and good communication - flagged issues early instead of letting them pile up before launch.",
    // name: "Client Name",
    // role: "Role, Company",
  },
];

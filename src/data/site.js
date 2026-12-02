// Facts about Ezekiel used across the site. Source: docs/CONTENT.md (the only source of truth).
// Change them here and every page updates.
export const site = {
  name: 'Ezekiel Dunyo',
  // The live address. Share previews (LinkedIn, WhatsApp), the sitemap and canonical links use it.
  url: 'https://portfolio-ezekieldunyo.vercel.app',
  role: 'Full-stack developer',
  location: 'Accra, Ghana',
  // Used for the page description and link previews.
  intro: 'Full-stack developer in Accra, building secure web apps with PHP, Laravel, React and MySQL.',
  // The first screen: a small greeting, a big headline, then the role (chosen 1 December 2026).
  greeting: "Hi, I'm Ezekiel Dunyo",
  headline: 'I build secure web apps with PHP, Laravel, React and MySQL.',
  role: 'Full-stack developer in Accra.',
  status: 'Looking for a junior developer role',
  email: 'ezekieldunyo204@gmail.com',
  github: 'https://github.com/ezekieldunyo',
  linkedin: 'https://www.linkedin.com/in/ezekiel-dunyo',
  // Ezekiel's resume for the website (no phone number). Replace the file in public/resume/ to update it.
  resume: '/resume/Ezekiel_Dunyo_Resume.pdf',
  photo: '/img/ezekiel.jpg',
  // Small square crop of the same photo (96×96, about 3 KB) for the header icon.
  avatar: '/img/ezekiel-avatar.jpg',
}

// The About text Ezekiel approved (docs/CONTENT.md). One string per paragraph.
export const about = [
  "After high school I wanted a career that could support me and my family. I went to IPMC set on studying cyber security, but the woman I spoke to there told me to learn the basics of web development first. So I enrolled in the NCC Education Level 4 Diploma in Computing, which covered programming, computer systems, networks, databases, web development and maths for computing.",
  "At first I wasn't interested, and I spent my spare time practising cyber security on TryHackMe. Building a frontend project and a database project in class changed my mind. Around the same time I was watching Iman Musa on YouTube and learning HTML, CSS and JavaScript on Codecademy and from his crash courses, with W3Schools, which my tutor at IPMC recommended, as a reference. Later I learnt React the same way, on Codecademy and from Iman Musa's and Bro Code's YouTube channels, and Miraya van Diepen's videos inspired how I approach frontend design.",
  "The moment that hooked me for good was launching a social network and watching real people sign up. Since then I've built full-stack apps in PHP, Laravel, React and MySQL, from a code security scanner to an AI tutoring app, and I still care about making them secure. Along the way I started packaging my projects with Docker, and I moved from plain PHP to Laravel for my final-year project because with plain PHP I had to handle security myself, while Laravel has protection built in for things like CSRF, SQL injection and sessions.",
  "I'm looking for a junior software developer or full-stack role where I can ship real features, learn from experienced engineers and keep growing.",
]

export const experience = [
  {
    role: 'FullStack Development Intern',
    organisation: 'CodeAlpha',
    dates: 'September to October 2026',
    detail: 'Built Wavelink, a social network, and Lace & Line, an online sneaker shop.',
  },
]

export const education = [
  {
    title: 'NCC Education Level 5 Diploma in Computing',
    place: 'IPMC College of Technology, Accra',
    dates: 'March 2025 to 2027 (expected)',
    detail: 'Final-year project: QuickFit Studio.',
  },
  {
    title: 'NCC Education Level 4 Diploma in Computing (with Business Management)',
    dates: 'Awarded 27 July 2026',
  },
]

export const skills = [
  { group: 'Languages', items: ['PHP', 'JavaScript', 'SQL', 'HTML', 'CSS'] },
  { group: 'Frameworks and libraries', items: ['Laravel', 'React', 'Vite', 'React Router', 'Tailwind CSS'] },
  { group: 'Data', items: ['MySQL', 'PDO', 'Relational database design'] },
  { group: 'Practices', items: ['REST APIs', 'Authentication (sessions and JSON Web Tokens)', 'CSRF protection', 'Prepared statements', 'Secure file uploads', 'Automated tests'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Vercel', 'Render', 'InfinityFree'] },
  { group: 'Integrations', items: ['Google Gemini API', 'GitHub REST API', 'Paystack'] },
]

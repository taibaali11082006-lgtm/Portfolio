const BASE = import.meta.env.BASE_URL;

// ======== EDIT YOUR DETAILS HERE ========
export const profile = {
  name: 'Taiba Ali',
  role: 'Web Developer',
  intro: 'I create clean, responsive and easy-to-use websites that look good on every screen.',
  tagline: 'Building clean and responsive websites.',
  // put your picture in the "public" folder (for example public/profile.jpg) and change this name
  photo: `${BASE}pic.jpeg`,
  github: 'https://github.com/taibaali11082006-lgtm',
  linkedin: 'https://www.linkedin.com/in/taiba-ali',
  email: 'taiba.ali11082006@gmail.com',
  phone: '+92 301 8781287',
  location: 'Bahawalpur, Pakistan',
};

export const aboutTitle = 'Web Developer';
export const aboutChips = ['Web Developer', 'Responsive Design', 'Clean Code'];

export const about = [
  'I am Taiba Ali, a web developer who enjoys turning ideas into simple and attractive websites. I like building pages that are fast, easy to navigate and comfortable to use on phones, tablets and computers.',
  'I build the structure and style of websites with HTML and CSS, and I use Java and Python to write the logic behind them. I also work with databases to store and manage information.',
  'I enjoy learning new tools, improving my projects step by step and writing code that is clear and easy to maintain.',
];

export const skills = [
  { title: 'Web Development', items: ['HTML', 'CSS'] },
  { title: 'Programming', items: ['Java', 'Python'] },
  { title: 'Database', items: ['Database'] },
];

// tech: add technology tags if you want them shown on the card
// link / code: add the live URL or GitHub URL of a project to show its button
export const projects = [
  {
    title: 'Furniture Website',
    type: 'Website',
    description: 'A furniture website that presents products in a clean, easy-to-browse layout so visitors can explore the collection.',
    tech: [],
    link: '',
    code: '',
  },
  {
    title: 'Todo App',
    type: 'Web App',
    description: 'A simple task manager to add, complete and remove daily tasks and stay organised.',
    tech: [],
    link: '',
    code: '',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

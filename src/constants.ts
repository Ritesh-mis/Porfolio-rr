import { Project, Service, SkillGroup, Certification } from './types';

export const SERVICES: Service[] = [
  {
    title: "Web Development",
    description: "Building responsive frontend and robust backend solutions using modern technologies.",
    icon: "Layout"
  },
  {
    title: "AI & ML Solutions",
    description: "Developing intelligent models, NLP systems, and computer vision applications.",
    icon: "Brain"
  },
  {
    title: "Data Analysis",
    description: "Transforming raw data into actionable insights through visualization and statistical analysis.",
    icon: "BarChart3"
  },
  {
    title: "Automation",
    description: "Creating smart Python scripts and bots to automate repetitive tasks and workflows.",
    icon: "Zap"
  },
  {
    title: "Custom Software",
    description: "Tailored software solutions designed to solve specific business problems.",
    icon: "Code2"
  }
];

export const SKILLS: SkillGroup[] = [
  {
    category: "Programming",
    skills: ["Python", "JavaScript", "TypeScript", "C++"]
  },
  {
    category: "Web Development",
    skills: ["HTML5", "CSS3", "React", "Node.js", "Tailwind CSS"]
  },
  {
    category: "AI / ML",
    skills: ["OpenCV", "NLP", "Machine Learning", "Deep Learning", "TensorFlow"]
  },
  {
    category: "Data Science",
    skills: ["SQL", "Pandas", "NumPy", "Power BI", "Matplotlib"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "AI Focus Monitoring System",
    description: "A real-time monitoring system that detects eye focus and mobile phone usage to provide alerts for productivity.",
    tech: ["Python", "OpenCV", "Deep Learning"],
    category: "AI",
    image: "src/assets/2.jpeg"
  },
  {
    id: 2,
    title: "AI Local News Summarizer",
    description: "NLP-based application that scrapes local news and provides concise, readable summaries.",
    tech: ["Python", "NLP", "BeautifulSoup"],
    category: "AI",
    image: "https://picsum.photos/seed/news/600/400"
  },
  {
    id: 3,
    title: "Sales Data Analysis Dashboard",
    description: "Comprehensive dashboard visualizing sales trends, customer behavior, and revenue growth.",
    tech: ["Python", "Pandas", "Power BI"],
    category: "Data",
    image: "https://picsum.photos/seed/dashboard/600/400"
  },
  {
    id: 4,
    title: "Modern Portfolio Website",
    description: "A fully responsive, high-performance portfolio website with smooth animations and dark mode.",
    tech: ["React", "Tailwind CSS", "Motion"],
    category: "Web",
    image: "https://picsum.photos/seed/portfolio/600/400"
  },
  {
    id: 5,
    title: "Task Automation Bot",
    description: "Python-based automation script for handling repetitive web tasks and data entry.",
    tech: ["Python", "Selenium", "Automation"],
    category: "Automation",
    image: "https://picsum.photos/seed/bot/600/400"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "Full Stack Development", issuer: "Simplilearn" },
  { name: "Business & IT Skills", issuer: "HP Life" },
  { name: "Data Science Specialization", issuer: "Intellipaat" }
];

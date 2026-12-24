import { Github, Linkedin, Instagram, MessageCircle, type LucideIcon } from 'lucide-react'

export interface NavLink {
  name: string
  href: string
}

export interface Project {
  id: number
  title: string
  category: string
  description: string
  tech: string[]
  image: string
  link?: string
}

export interface Experience {
  year: string
  role: string
  company: string
  description: string[]
  tech: string[]
}

export interface SkillCategory {
  title: string
  skills: string[]
}

export interface Blog {
  id: number
  title: string
  excerpt: string
  tags: string[]
  image: string
}

export interface SocialLink {
  icon: LucideIcon
  href: string
  label: string
}

export const personalInfo = {
  name: 'Mithun Thomas',
  alternateName: 'Mithun Thomas Thottathil',
  firstName: 'MITHUN',
  lastName: 'THOMAS',
  role: 'Full Stack Developer',
  email: 'mithunthomas003@gmail.com',
  phone: '+91 9895493897',
  whatsapp: 'https://wa.me/919895493897',
  location: 'Kerala, India',
  availability: 'AVAILABLE FOR WORK',
  workType: 'REMOTE · WORLDWIDE',
  bio: 'Computer Science student and Full Stack Developer interested in software engineering, backend development, web technologies, and AI.',
  aboutDetailed: 'Based in Kerala, India, I specialize in building end-to-end applications with a focus on modern web technologies like React, FastAPI, and Node.js. My journey in tech is driven by a passion for solving complex problems and creating seamless user experiences. Currently pursuing my B.Tech in Computer Science at the College of Engineering, Kottarakkara, I have already worked on diverse projects ranging from FinTech solutions to AI-powered image processing.',
  github: 'https://github.com/mithun2003',
  linkedin: 'https://www.linkedin.com/in/mithunthomas3897/',
  medium: 'https://medium.com/@mithun003',
  x: 'https://x.com/mithun_thomas_',
  instagram: 'https://www.instagram.com/mithun_thomas___/',
  facebook: 'https://www.facebook.com/mithunthomas003',
}

export const navLinks: NavLink[] = [
  { name: 'WORK', href: '#work' },
  { name: 'ABOUT', href: '#about' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'SKILLS', href: '#stack' },
  { name: 'GIT', href: '#github' },
  { name: 'CONTACT', href: '#contact' },
]

export const techStack = ['PYTHON', 'FASTAPI', 'REACT', 'NEXT.JS', 'TYPESCRIPT', 'AWS', 'DOCKER']

export const projects: Project[] = [
  {
    id: 1,
    title: 'ArtistKashi',
    category: 'E-COMMERCE / ART',
    description: 'A full-stack foundation for art education and curated painting commerce, built with a Next.js frontend and FastAPI backend.',
    tech: ['NEXT.JS', 'FASTAPI', 'TAILWIND CSS'],
    image: '/artistkashi-hero.webp' ,
    link: 'https://github.com/mithun2003/artistkashi',
  },
  {
    id: 2,
    title: 'SignSync',
    category: 'AI / ACCESSIBILITY',
    description: 'A sign language application organized as separate Angular frontend and FastAPI backend repositories.',
    tech: ['ANGULAR', 'FASTAPI', 'DOCKER'],
    image: '/signsync-hero.webp',
    link: 'https://github.com/mithun2003/SignSync'
  },
  {
    id: 3,
    title: 'Gamma AI Watermark Remover',
    category: 'AI / IMAGE PROCESSING',
    description: 'A FastAPI web application that detects and removes Gamma branding from PDF files.',
    tech: ['PYTHON', 'FASTAPI', 'PYMUPDF'],
    image: '/watermark-hero.webp',
    link: 'https://github.com/mithun2003/gamma-ai-watermark-remover',
  },
  {
    id: 4,
    title: 'AI Tuberculosis Detector',
    category: 'AI / HEALTHCARE',
    description: 'A tuberculosis screening web application that predicts probability from chest X-rays, with a FastAPI backend and HTML, CSS, and JavaScript frontend.',
    tech: ['PYTHON', 'FASTAPI', 'JAVASCRIPT'],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=800&fit=crop',
    link: 'https://github.com/mithun2003/ai-tuberculosis-detection',
  },
]
 
export const experiences: Experience[] = [
  {
    year: '2024 - 2028',
    role: 'B.Tech Student',
    company: 'College of Engineering, Kottarakkara',
    description: [
      'Pursuing Computer Science and Engineering.',
      'Focusing on Data Structures, Algorithms, and System Design.',
      'Active participant in technical labs and open-source projects.',
    ],
    tech: ['C', 'PYTHON', 'DSA', 'SYSTEM DESIGN'],
  },
  {
    year: '2022 - PRESENT',
    role: 'Freelance Developer',
    company: 'Self-Employed',
    description: [
      'Architected and delivered custom web solutions for diverse clients.',
      'Developed AI-integrated applications like Gamma AI Watermark Remover.',
      'Creating scalable SaaS products and e-commerce platforms.',
    ],
    tech: ['PYTHON', 'NODE.JS', 'TYPESCRIPT', 'REACT'],
  },
  {
    year: '2023 - 2024',
    role: 'Software Developer',
    company: 'Zil Money',
    description: [
      'Developed and optimized FinTech payment and payroll solutions.',
      'Built scalable backend architectures using Python and FastAPI.',
      'Implemented responsive frontend interfaces with React and Tailwind CSS.',
    ],
    tech: ['FASTAPI', 'REACT', 'POSTGRESQL', 'AWS'],
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'C', 'HTML', 'CSS/SASS'],
  },
  {
    title: 'Backend & AI',
    skills: ['FastAPI', 'Django', 'Node.js', 'PyTorch', 'REST APIs', 'SQLAlchemy'],
  },
  {
    title: 'Frontend & UI',
    skills: ['React', 'Angular', 'Tailwind CSS', 'Redux', 'Framer Motion', 'Bootstrap'],
  },
  {
    title: 'DevOps & Tools',
    skills: ['AWS', 'Docker', 'Git', 'Bitbucket', 'CI/CD', 'Nginx'],
  },
]

export const certifications = [
  {
    num: '01',
    title: 'CS50x: Introduction to Computer Science',
    issuer: 'Harvard University',
  },
  {
    num: '02',
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta',
  },
  {
    num: '03',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
  },
];

export const marqueeItems = [
  'Python', 'FastAPI', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 
  'AWS', 'Docker', 'Django', 'PyTorch', 'Angular', 'Tailwind CSS'
]

export const blogs: Blog[] = [
  {
    id: 1,
    title: 'AI in Healthcare: Detecting Tuberculosis with Deep Learning',
    excerpt: 'Exploring the challenges and successes of building a TB detection system using CNNs and medical datasets.',
    tags: ['AI', 'Healthcare', 'Python'],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=500&fit=crop',
  },
  {
    id: 2,
    title: 'Building Scalable APIs with FastAPI 2.0',
    excerpt: 'Deep dive into asynchronous patterns, database migrations, and performance optimization in modern Python web development.',
    tags: ['FastAPI', 'Python', 'Backend'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop',
  },
  {
    id: 3,
    title: 'Intelligent Image Processing with Gamma AI',
    excerpt: 'How we used deep learning to create a precise watermark removal tool that maintains image integrity.',
    tags: ['AI', 'Python', 'Image Processing'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop',
  },
]

export const socialLinks: SocialLink[] = [
  { icon: Github, href: personalInfo.github, label: 'GitHub' },
  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: Instagram, href: personalInfo.instagram, label: 'Instagram' },
  { icon: MessageCircle, href: personalInfo.whatsapp, label: 'WhatsApp' },
]

export const footerLinks: NavLink[] = [
  { name: 'ABOUT', href: '#about' },
  { name: 'PROJECTS', href: '#work' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'SKILLS', href: '#stack' },
  { name: 'GIT STATS', href: '#github' },
  { name: 'CONTACT', href: '#contact' },
]


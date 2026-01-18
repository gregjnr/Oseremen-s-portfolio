
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "AI-Driven SaaS Platform",
    description: "A comprehensive SaaS dashboard featuring machine learning insights, real-time data streaming, and automated workflow management.",
    tags: ["React", "Next.js", "Tailwind CSS", "Gemini API"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=500",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "Eco-Friendly E-Commerce",
    description: "A high-performance marketplace for sustainable goods, optimized for lightning-fast delivery and intuitive mobile interactions.",
    tags: ["Typescript", "Node.js", "Redux", "PostgreSQL"],
    imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800&h=500",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Creative Portfolio Engine",
    description: "A headless CMS-driven portfolio template designed for artists and developers to showcase their work with cinematic flair.",
    tags: ["Three.js", "Framer Motion", "GSAP", "React"],
    imageUrl: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=800&h=500",
    liveUrl: "#",
    githubUrl: "#"
  }
];

export const SKILLS = [
  "React & Next.js", "TypeScript", "Tailwind CSS", "Node.js", 
  "UI/UX Design", "GraphQL", "Cloud Infrastructure", "Motion Graphics"
];

export const SERVICES = [
  {
    title: "Full-Stack Development",
    description: "Building robust, scalable applications from end-to-end with modern tech stacks.",
    icon: "code"
  },
  {
    title: "UI/UX Design",
    description: "Crafting beautiful, intuitive interfaces that prioritize user experience and conversion.",
    icon: "design"
  },
  {
    title: "Performance Optimization",
    description: "Ensuring your digital presence is blazing fast, SEO-friendly, and accessible to everyone.",
    icon: "speed"
  }
];

export const SYSTEM_INSTRUCTION = `You are the AI assistant for Ojiemuada Praise Oseremen's portfolio. 
Oseremen is a world-class Web Developer and UI Designer based in Lagos, Nigeria. 
He specializes in React, TypeScript, and elegant UI solutions.
Keep your responses professional, friendly, and helpful. 
When asked about his contact info, refer them to the contact section or mention his email: praisegreg663@gmail.com.`;

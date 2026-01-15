import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: "thriveup",
    title: "ThriveUp",
    description: "Cross-platform campus engagement app enabling students to explore, register, and connect for campus events. Features personalized recommendations using CoreML and real-time event updates.",
    technologies: ["Swift", "SwiftUI", "React", "Firebase", "CoreML", "Node.js"],
    image: "/images/Thriveupwebsite.png",
    links: {
      live: "https://thriveup-web.vercel.app/",
      appStore: "https://apps.apple.com/in/app/thriveup/id6743316129",
      github: "https://github.com/Yash9837/ThriveUp"
    },
    featured: true
  },
  {
    id: "insights-ai",
    title: "Insights.AI",
    description: "Conversational analytics platform for business intelligence. Upload CSV datasets, ask natural language questions, and get visualized results with intelligent query processing.",
    technologies: ["React", "Node.js", "Tailwind CSS", "Gemini AI", "Chart.js", "Express"],
    image: "/images/Thriveupwebsite.png",
    links: {
      live: "https://insights-ai-demo.netlify.app",
      github: "https://github.com/Yash9837/Insights.AI"
    },
    featured: true
  },
  {
    id: "kathanam",
    title: "Kathanam",
    description: "Cross-platform inclusive education platform for deaf, mute, and neurodiverse communities. Features sign language animations, text-to-sign, and speech-to-sign translation.",
    technologies: ["React", "Firebase", "TensorFlow", "Swift", "CoreML", "WebRTC"],
    image: "/images/Kathanamwebsite.png",
    links: {
      github: "https://github.com/Yash9837/Khatanam-App",
      live: "https://kathanam-bridging-communication-for-the-deaf-and-mute.vercel.app"
    },
    featured: true
  },
  {
    id: "leadflow",
    title: "LeadFlow",
    description: "Modern, full-stack CRM application designed for real estate professionals to manage buyer leads efficiently. Built with Next.js 15, it provides a seamless experience for tracking leads from initial contact to successful conversion.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    image: "/images/Leadflow.png",
    links: {
      live: "https://lead-flow-mauve.vercel.app/landing",
      github: "https://github.com/Yash9837/LeadFlow"
    },
    featured: true
  },
  {
    id: "sensex-ai",
    title: "Sensex.AI",
    description: "AI-powered stock market prediction system for BSE SENSEX using Polynomial Regression. Features a premium React dashboard with glassmorphism UI for visualizing 5-day forecasts and model comparisons.",
    technologies: ["Python", "React", "scikit-learn", "Chart.js", "Vite", "Pandas"],
    image: "/images/sensex.ai.png",
    links: {
      github: "https://github.com/Yash9837/Sensex-AI"
    },
    featured: true
  }
];

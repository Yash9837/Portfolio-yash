import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: "thriveup",
    title: "ThriveUp",
    description: "Cross-platform campus engagement app enabling students to explore, register, and connect for campus events. Features personalized recommendations using CoreML and real-time event updates.",
    technologies: ["Swift", "SwiftUI", "React", "Firebase", "CoreML", "Node.js"],
    links: {
      appStore: "https://apps.apple.com/app/thriveup",
      github: "https://github.com/Yash9837/ThriveUp"
    },
    featured: true
  },
  {
    id: "insights-ai",
    title: "Insights.AI",
    description: "Conversational analytics platform for business intelligence. Upload CSV datasets, ask natural language questions, and get visualized results with intelligent query processing.",
    technologies: ["React", "Node.js", "Tailwind CSS", "Gemini AI", "Chart.js", "Express"],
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
    links: {
      github: "https://github.com/Yash9837/Kathanam",
      live: "https://kathanam-education.netlify.app"
    },
    featured: true
  }
];

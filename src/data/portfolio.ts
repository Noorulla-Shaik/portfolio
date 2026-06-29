export interface ProfileInfo {
  name: string;
  titles: string[];
  bio: string;
  education: {
    degree: string;
    major: string;
    institution: string;
    duration: string;
    details?: string;
  }[];
  goals: string[];
  interests: string[];
  resumeUrl: string;
  githubUsername: string;
}

export interface Skill {
  name: string;
  iconName: string; // Resolves to a Lucide icon component name
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  githubUrl: string;
  demoUrl?: string;
  featured?: boolean;
}

export interface Certification {
  title: string;
  organization: string;
  date: string;
  imageUrl: string;
  credentialUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  resume: string;
}

export const portfolioData: {
  profile: ProfileInfo;
  skillCategories: SkillCategory[];
  projects: Project[];
  certifications: Certification[];
  experiences: Experience[];
  socialLinks: SocialLinks;
} = {
  profile: {
    name: "Shaik Baba Mohiddin Noorulla",
    titles: [
      "AI Engineer",
      "Full Stack Developer",
      "Google Cloud Enthusiast"
    ],
    bio: "I am a B.Tech Artificial Intelligence & Machine Learning student passionate about building intelligent solutions, robust web applications, and leveraging cloud architectures. I love combining state-of-the-art AI capabilities like the Gemini API with modern full-stack development tools to solve real-world problems.",
    education: [
      {
        degree: "Bachelor of Technology",
        major: "CSE(Artificial Intelligence & Machine Learning)",
        institution: "KITS Akshar Institute OF Technology",
        duration: "2024 - Present",
        details: "Focusing on Deep Learning, Natural Language Processing, Cloud Computing, and Software Engineering principles."
      }
    ],
    goals: [
      "Develop scalable AI agents and custom generative AI workflows.",
      "Expand expertise in Google Cloud Platform architecture and DevOps.",
      "Contribute to meaningful open-source software and collaborate on innovative products."
    ],
    interests: [
      "Generative AI & LLMs",
      "Full-stack Web Technologies",
      "Cloud Architectures",
      "Participating in Hackathons",
      "Technical Blogging",
      "Prompt Engineering"
    ],
    resumeUrl: "/Noorulla-Resume.pdf",
    githubUsername: "Noorulla-Shaik"
  },
  skillCategories: [
    {
      category: "Programming",
      skills: [
        { name: "Python", iconName: "Terminal" },
        { name: "Java", iconName: "Coffee" },
        { name: "JavaScript", iconName: "Cpu" },
        { name: "C", iconName: "Code" }
      ]
    },
    {
      category: "Frontend",
      skills: [
        { name: "React", iconName: "Layers" },
        { name: "HTML5", iconName: "Globe" },
        { name: "CSS3", iconName: "Palette" },
        { name: "Tailwind CSS", iconName: "Wind" }
      ]
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", iconName: "Server" },
        { name: "Express.js", iconName: "Activity" }
      ]
    },
    {
      category: "AI & Cloud",
      skills: [
        { name: "Gemini API", iconName: "Sparkles" },
        { name: "Firebase", iconName: "Flame" },
        { name: "Google Cloud", iconName: "Cloud" }
      ]
    },
    {
      category: "Tools",
      skills: [
        { name: "Git", iconName: "GitBranch" },
        { name: "GitHub", iconName: "Github" },
        { name: "VS Code", iconName: "Sliders" }
      ]
    }
  ],
  projects: [
    {
      title: "StartupSpark AI",
      description: "An AI-powered startup validation platform that analyzes business ideas, generates SWOT insights, evaluates market potential, and helps entrepreneurs refine their concepts with intelligent recommendations.",
      technologies: ["React", "TypeScript", "Google Gemini API", "Vite", "CSS Modules"],
      imageUrl: "/projects/startupsparkai.png",
      githubUrl: "https://github.com/Noorulla-Shaik/StartupSpark-AI",
      demoUrl: "https://startup-spark-ai-smur.vercel.app/",
      featured: true
    },
    {
      title: "SkyCast Weather",
      description: "A modern weather forecasting application delivering real-time weather conditions, location-based forecasts, and an intuitive user experience with a clean, responsive interface.",
      technologies: ["React", "TypeScript", "OpenWeather API",  "Vite"],
      imageUrl: "/projects/weather.png",
      githubUrl: "https://github.com/Noorulla-Shaik/Skycast",
      demoUrl: "https://skycast-jet.vercel.app/",
      featured: true
    },
    {
      title: "🚧 AI Project — Coming Soon",
      description: "Currently developing an innovative AI-powered application focused on solving real-world problems using Machine Learning and Generative AI. Stay tuned for upcoming updates.",
      technologies: ["React", "Python", "TypeScript", "AI/ML", "Google Gemini API"],
      imageUrl: "/projects/coming-soon.png",
      githubUrl: "",
      demoUrl: "",
      featured: false
    }
  ],
certifications: [
  {
    title: "Google Skills Arcade: Voyage (June 2026)",
    organization: "Google Cloud",
    date: "2026",
    imageUrl: "/certifications/arcade-certificate.png",
    credentialUrl: "https://www.skills.google/public_profiles/fec34b58-fcd9-4b33-ac2e-0efbb7bfc986/badges/25125238"
  },
  {
    title: "Configure Service Accounts and IAM Roles for Google Cloud",
    organization: "Google for Developers",
    date: "2026",
    imageUrl: "/certifications/IAM-certificate.png",
    credentialUrl: "https://certificate.hack2skill.com/verify/2026H2SBWAIBTPD-P00346"
  },
  {
    title: "Build with AI Bootcamp – Certificate of Participation",
    organization: "Google Cloud Skills Boost",
    date: "2025",
    imageUrl: "/certifications/bwa-certificate.png",
    credentialUrl: "https://www.cloudskillsboost.google/public_profiles/fec34b58-fcd9-4b33-ac2e-0efbb7bfc986/badges/14774868?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share"
  }
],
  experiences: [
    {
      role: "B.Tech Student in AI & ML",
      company: "Academic Studies",
      duration: "2023 - Present",
      description: [
        "Studying core computer science algorithms, neural network design, and natural language processing architectures.",
        "Developing hands-on projects combining Generative AI frameworks with web application stacks.",
        "Actively participating in student technical societies, hosting bootcamps, and coding hackathons."
      ]
    },
    {
      role: "Google Cloud Student Lead / Enthusiast",
      company: "GDG On Campus / Campus Club",
      duration: "2024 - Present",
      description: [
        "Organizing technical workshops on Google Cloud Fundamentals, Firebase, and Gemini API integrations.",
        "Assisting 50+ students in getting started with Google Cloud Quicklabs and cloud sandbox credits.",
        "Evangelizing modern serverless structures and cloud security best practices."
      ]
    }
    
  ],
  socialLinks: {
    github: "https://github.com/Noorulla-Shaik",
    linkedin: "https://www.linkedin.com/in/shaik-noorulla45/",
    email: "mailto:shaiknoorulla01@gmail.com", 
    resume: "/Noorulla-Resume.pdf"
  }
};

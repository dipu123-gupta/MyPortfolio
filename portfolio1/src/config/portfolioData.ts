import profileImg from '../assets/profile.jpg';
import location from '../assets/location.png';
import walmat from '../assets/walmart.png';
import homeService from '../assets/homeService.png';
import portfolioImg from '../assets/portfolio.png';
import ims from '../assets/ims.png';
import college from '../assets/college_event.jpg';
import event from "../assets/college_event1.jpg"
import HackThon from "../assets/HackThone.png"
import project from "../assets/homeService.png"
import project1 from "../assets/portfolio.png"

export interface JourneyNode {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface EducationNode {
  degree: string;
  branch?: string;
  institution: string;
  score: string;
  period: string;
}

export interface SkillNode {
  name: string;
  level: number; // 0 to 100
}

export interface SkillCategory {
  title: string;
  skills: SkillNode[];
}

export interface ProjectNode {
  id: string;
  title: string;
  overview: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  github: string;
  demo: string;
  image: string; // Placeholder or actual image path
}

export interface AchievementNode {
  title: string;
  description: string;
  iconName: string;
}

export interface CertificateNode {
  title: string;
  issuer: string;
  date: string;
  image: string;
  downloadUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'College' | 'Projects' | 'Hackathons' | 'Events' | 'Coding' | 'Personal';
  image: string;
}

export interface SocialCard {
  platform: string;
  username: string;
  description: string;
  url: string;
  color: string; // Tailwind glow class helper or border accent
  iconName: string;
}

export interface ServiceNode {
  title: string;
  description: string;
  iconName: string;
}

export interface TestimonialNode {
  name: string;
  role: string;
  message: string;
  avatar: string;
}

export interface BlogNode {
  title: string;
  summary: string;
  date: string;
  category: string;
  link: string;
  readTime: string;
}

export const portfolioData = {
  personalInfo: {
    name: "Dipu Kumar Gupta",
    profileImage: profileImg, // Copied from media attachment
    illustrationUrl: "https://assets.codepen.io/1651485/web-developer.json",
    titles: [
      "Software Engineer",
      "Full Stack Web Developer",
      "MERN Stack Developer",
      "Backend Developer",
      "Java Developer",
      "API Developer"
    ],
    bio: "Hi, I'm Dipu Kumar Gupta, a passionate Software Engineer and Full Stack MERN Developer with a Bachelor's degree in Computer Science Engineering. I enjoy turning ideas into modern, scalable, and user-friendly web applications that solve real-world problems. My core expertise lies in the MERN Stack (MongoDB, Express.js, React.js, and Node.js). I focus on writing clean, maintainable, and efficient code while following industry best practices.",
    careerObjective: "Aspiring Full Stack Developer and B.Tech Computer Science student with hands-on experience in building scalable web applications using the MERN Stack. Proficient in Java, JavaScript, React.js, Node.js, Express.js, and MongoDB, with a strong understanding of REST APIs and role-based authentication. Seeking an entry-level Software Developer role to apply my problem-solving skills, contribute to real-world projects, and grow in a dynamic development environment.",
    degree: "Bachelor of Technology",
    branch: "Computer Science Engineering",
    cgpa: "8.0",
    location: "Motihari, Bihar, India",
    languages: ["English", "Hindi"],
    interests: ["Full Stack Development", "REST APIs", "DSA (Java)", "Software Testing (QA)"],
    resumeUrl: "/resume.pdf",
    email: "kumardipu845420@gmail.com",
    phone: "8409229839",
    stats: {
      projectsCount: 4,
      experienceMonths: 12,
      skillsCount: 18,
      certificatesCount: 7,
      codingHours: 1500
    }
  },

  journey: [
    {
      year: "2022",
      title: "B.Tech CSE Journey Initiated",
      subtitle: "GIET Baniatangi Odisha",
      description: "Started my B.Tech in Computer Science & Engineering and built a strong foundation in programming, Object-Oriented Programming, Data Structures, Algorithms, and problem-solving."
    },
    {
      year: "2023",
      title: "Web Development Foundations",
      subtitle: "HTML, CSS, JavaScript, SQL & Java",
      description: "Developed a strong understanding of web development and database fundamentals. Built responsive interfaces and practiced JavaScript programming, SQL queries, and core programming concepts.",
      Skills:"HTML5 • CSS3 • JavaScript ES6+ • SQL • Responsive Design"
    },
    {
      year: "2024",
      title: "Full Stack MERN Specialization",
      subtitle: "React.js, Node.js, Express.js & MongoDB",
      description: "Focused on modern full-stack development and built RESTful applications with authentication, database integration, asynchronous programming, and scalable backend architecture.",
      Skills: "React.js • Node.js • Express.js • MongoDB • REST APIs • JWT • Async JavaScript"
    },
    {
      year: "2025",
      title: "Advanced Projects & Real-World Integration",
      subtitle: "LMS(Learning Management System) , Location Tracking Systems & Service Booking Platforms, Walmart Clone, Portfolio website, and more",
      description: "Developed feature-rich applications integrating dashboards, role-based access, authentication, REST APIs, database management, maps, geolocation, and real-world business workflows.",
      Skills: "REST API Architecture • Role-Based Access • JWT Authentication • Geolocation APIs • Dashboard Development • MERN Stack",
      
    },
    {
      year: "2026",
      title: "Engineering Graduation & Professional Launch",
      subtitle: "B.Tech CSE Graduate | 8.0 CGPA",
      description: "Completed my B.Tech in Computer Science & Engineering and developed multiple full-stack projects. Currently focused on applying my technical skills to professional Full-Stack Development and Software Engineering opportunities.",
      Skills:"Full-Stack Development • Software Engineering • Git & GitHub • Deployment • CI/CD • Software Quality"
    }
  ] as JourneyNode[],

  education: [
    {
      degree: "B.Tech in Computer Science Engineering (B.Tech CSE)",
      institution: "Gandhi Institute for Education and Technology, Khordha (BPUT)",
      score: "7.5 CGPA",
      period: "2022 - 2026"
    },
    {
      degree: "12th (Intermediate Science)",
      institution: "Shri Vishnu Prakash High School, Gulwara Madhuban, East Champaran, Bihar (BSEB)",
      score: "63.2%",
      period: "2021 - 2022"
    },
    {
      degree: "10th (Matriculation)",
      institution: "High School Madhuban, East Champaran, Bihar (BSEB)",
      score: "60%",
      period: "2019 - 2020"
    }
  ] as EducationNode[],

  skills: [
    {
      title: "Programming",
      skills: [
        { name: "Java", level: 85 },
        { name: "JavaScript", level: 90 },
        { name: "Python", level: 75 },
        { name: "C", level: 80 }
      ]
    },
    {
      title: "Frontend Technologies",
      skills: [
        { name: "React.js", level: 88 },
        { name: "HTML5 & CSS3", level: 92 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Bootstrap", level: 80 }
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 87 },
        { name: "MongoDB", level: 85 },
        { name: "Redis", level: 70 },
        { name: "SQL / MySQL", level: 80 },
        { name: "REST APIs Development", level: 90 }
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "Postman", level: 88 },
        { name: "Data Structures & Algorithms", level: 80 }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "lms",
      title: "LMS (Learning Management System)",
      overview: "Developed a full Learning Management System platform with comprehensive course and lecture management controls.",
      problem: "Standard educational platforms often lack unified student/teacher roles, secure authorization guards, or robust lecture organization structures.",
      solution: "Built a structured full-stack MERN portal complete with role-based JWT auth access, payment pathways, and assets storage using Cloudinary.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Cloudinary"],
      features: [
        "Authentication & JWT session authorizations",
        "Role-based dashboard views (Student / Instructor)",
        "Course creation and lecture content management",
        "Secure payments integration using Razorpay mock",
        "Media uploads handled through Cloudinary CDN"
      ],
      github: "https://github.com/dipu123-gupta",
      demo: "https://lms-portal-demo.vercel.app",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "localservicehub",
      title: "LocalServiceHub (Service Booking Platform)",
      overview: "Built a full-stack Local Service Booking Platform using MERN Stack, connecting regional service providers and clients.",
      problem: "Finding local vetted technicians or scheduling appointments, tracking bookings, and processing wallet withdrawals is usually fragmented.",
      solution: "Designed a centralized service board with multi-role access (User/Provider/Admin), jobs dashboards, wallet systems, and notification logs.",
      techStack: ["React.js", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Cloudinary"],
      features: [
        "User, Provider, and Admin role workflows",
        "Service booking, scheduling, and provider job trackers",
        "Secure online transactions & Wallet withdrawal panels",
        "Automated invoices creation & system notifications",
        "Interactive Admin KPI reports metrics dashboard"
      ],
      github: "https://github.com/dipu123-gupta",
      demo: "https://localservicehub-7f9q.onrender.com/",
      image: homeService
    },
    {
      id: "geotrack",
      title: "GeoTrack Pro (Location Tracking System)",
      overview: "Developed a consent-based real-time location sharing platform enabling users to track live coordinates on interactive maps.",
      problem: "Standard geo-tracking packages often drop connection frames or fail to provide a clean history of previous paths without lag.",
      solution: "Integrated React/Node modules with Leaflet Maps overlays to render location timelines and map routing points with minimal query lag.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Leaflet.js", "REST APIs", "Geolocation API", "Tailwind CSS"],
      features: [
        "Consent-based real-time location streaming",
        "Interactive Leaflet maps coordinates marker visualization",
        "Device travel history logs dashboard tracking",
        "Clean responsive telemetry navigation panels"
      ],
      github: "https://github.com/dipu123-gupta",
      demo: "https://geotrack-pro.vercel.app",
      image: location
    },
    {
      id: "ecommerce-api",
      title: "Walmart Clone (Shop Smarter, Save Bigger)",
      overview: "Built a full-stack Walmart-inspired shopping experience with product discovery, cart workflows, and secure customer interactions.",
      problem: "E-commerce transactions demand secure role-based control, structured validations, and reliable shopping cart pipelines.",
      solution: "Engineered robust Express REST endpoints integrated with Mongoose schemes, user permissions validation, error-handling middleware, and Postman specs.",
      techStack: ["Node.js", "Express.js", "MongoDB", "JWT", "Mongoose", "Postman"],
      features: [
        "User authentication, authorization & password crypts",
        "Product, category, shopping cart, and order workflows",
        "CRUD operations with query filtering & pagination",
        "Input validations and custom centralized error handling middleware",
        "Secure API endpoints tested via Postman collections"
      ],
      github: "https://github.com/dipu123-gupta",
      demo: "https://walmart-4mbo.onrender.com/",
      image: walmat
    },
    {
      id: "cloud-security-video",
      title: "IMS (Inventry Management System) ",
      overview: "IMS (Institute Management System) is a web-based platform designed to manage students, teachers, courses, attendance, fees, and academic records efficiently. Built using the MERN stack, it provides role-based access, secure authentication, responsive dashboards, and centralized data management, helping institutes reduce manual work and improve overall administrative efficiency.",
      problem: "Managing student records, attendance, fees, teachers, and academic information manually is time-consuming and can lead to data errors and poor organization.",
      solution: "IMS provides a centralized digital platform to manage institute operations efficiently with role-based access, dashboards, secure authentication, and organized data management.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS","JWT Authentication", "REST APIs", "Cloudinary"],
      features: [
        "Student & Teacher Management with profiles, courses, and academic records",
        "Protected media presentation workflow",
        "Admin Dashboard with role-based access, analytics, search, and filtering",
        "Secure & Responsive System using authentication, REST APIs, and centralized database management."
      ],
      github: "https://github.com/dipu123-gupta",
      demo: "https://video-o6nd.onrender.com/",
      image: ims
    },
    {
      id: "portfolio-website",
      title: "Premium Portfolio Website",
      overview: "Created a modern, high-performance responsive portfolio to showcase engineering projects, timeline achievements, and skills.",
      problem: "Traditional text CVs or generic templates fail to capture the premium feel or the level of web animations mastery expected from developers.",
      solution: "Engineered a gorgeous dark-theme portal utilizing three-dimensional animations, smooth scroll wrappers, and custom cursor trackers.",
      techStack: ["React.js", "Vite", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "Lenis Scroll"],
      features: [
        "Morphing SVG loader and custom mouse followers",
        "Background canvas particle system rendering",
        "Centralized configuration for frictionless profile updates",
        "Fully responsive screen layouts with 95+ performance metrics"
      ],
      github: "https://github.com/dipu123-gupta",
      demo: "http://localhost:5173/",
      image: portfolioImg
    }
  ] as ProjectNode[],

  achievements: [
    {
      title: "MERN Stack Specialist",
      description: "Successfully architected, coded, and deployed 4 full-stack applications with advanced auth and database modeling.",
      iconName: "FiFolderPlus"
    },
    {
      title: "Robust REST APIs Builder",
      description: "Designed secure backend routes with strict validation, error control, and optimized MongoDB index pipelines.",
      iconName: "FiLock"
    },
    {
      title: "Data Structures & Java Coding",
      description: "Consistent problem solver specializing in object-oriented development and algorithmic optimizations.",
      iconName: "FiCode"
    }
  ] as AchievementNode[],

  certificates: [
    {
      title: "Java Full Stack Developer Virtual Internship",
      issuer: "EduSkills AICTE",
      date: "January - March 2026",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600",
      downloadUrl: "/eduskills_virtual_internship.pdf"
    },
    {
      title: "Alpha (DSA with Java) Certificate of Completion",
      issuer: "Apna College",
      date: "February 2026",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600",
      downloadUrl: "/apna_college_dsa.pdf"
    },
    {
      title: "One Month Summer Camp in Cyber Security",
      issuer: "ASD Academy",
      date: "July 01, 2024",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
      downloadUrl: "/cybersecurity_cert.pdf"
    },
    {
      title: "One Month Summer Camp in Website Development",
      issuer: "ASD Academy",
      date: "July 01, 2024",
      image: "https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&q=80&w=600",
      downloadUrl: "/webdev_cert.pdf"
    },
    {
      title: "Common Internship Test Certificate of Participation",
      issuer: "Internship Studio",
      date: "July 29, 2024",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=600",
      downloadUrl: "/internship_test_cert.pdf"
    },
    {
      title: "Complete Git and GitHub Course Certificate",
      issuer: "Geekster",
      date: "June 29, 2024",
      image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&q=80&w=600",
      downloadUrl: "/git_github_cert.pdf"
    },
    {
      title: "21 Days Masterclass on Data Science",
      issuer: "Pantech e Learning",
      date: "May 2024",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
      downloadUrl: "/datascience_cert.pdf"
    }
  ] as CertificateNode[],

  gallery: [
    {
      id: "gal1",
      title: "GIET Campus Tech Fest",
      category: "College",
      image: college
    },
    {
      id: "gal2",
      title: "Designing the LMS Architecture",
      category: "Projects",
      image: project
    },
    {
      id: "gal3",
      title: "Solving LeetCode Coding challenges",
      category: "Coding",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "gal4",
      title: "Hackathon Team Collaboration",
      category: "Hackathons",
      image: HackThon
    },
    {
      id: "gal5",
      title: "Portfolio Website Development",
      category: "Projects",
      image: project1
    },
    {
      id: "gal6",
      title: "College Tech Event Participation",
      category: "Events",
      image: event
    }
  ] as GalleryItem[],

  services: [
    {
      title: "Frontend Development",
      description: "Crafting beautiful, modern, high-performance UI systems with React, JavaScript, Tailwind, and interactive motion libraries.",
      iconName: "FiMonitor"
    },
    {
      title: "Backend Development",
      description: "Architecting secure APIs with Node, Express, custom session handles, JWT role validation, and advanced query optimization.",
      iconName: "FiServer"
    },
    {
      title: "Full Stack Development",
      description: "Structuring scalable end-to-end applications from custom database schemas (MongoDB, SQL) to fully responsive client layouts.",
      iconName: "FiLayers"
    },
    {
      title: "REST APIs Engineering",
      description: "Developing robust, clean API endpoints documented with standard rules, JWT guards, input validation checks, and error responses.",
      iconName: "FiCode"
    },
    {
      title: "Java Programming",
      description: "Writing clean, efficient, and robust object-oriented software systems using core Java principles and design patterns.",
      iconName: "FiStar"
    },
    {
      title: "Data Structures & Algorithms (DSA)",
      description: "Analyzing time and space complexity, utilizing optimal structures, and solving critical algorithmic problems in Java.",
      iconName: "FiCpu"
    }
  ] as ServiceNode[],

  testimonials: [
    {
      name: "GIET Project Coordinator",
      role: "Academic Evaluator",
      message: "Dipu's academic project work on LMS and Local Service Hub represents high-quality engineering. He is a very promising full stack developer.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    }
  ] as TestimonialNode[],

  blogs: [
    {
      title: "Understanding MERN Stack & REST API Best Practices",
      summary: "Understand standard MERN controllers, middleware patterns, global error exception handlers, and security headers.",
      date: "May 12, 2026",
      category: "Node.js",
      link: "#",
      readTime: "8 min read"
    }
  ] as BlogNode[],

  socialHub: [
    {
      platform: "GitHub",
      username: "@dipu123-gupta",
      description: "Explore my source code, libraries, and open-source contributions.",
      url: "https://github.com/dipu123-gupta",
      color: "shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:border-white/30",
      iconName: "FiGithub"
    },
    {
      platform: "LinkedIn",
      username: "Dipu Kumar Gupta",
      description: "Connect with me professionally, view project highlights and journey details.",
      url: "https://linkedin.com/in/dipu-kumar-gupta-38327b295",
      color: "shadow-[0_0_20px_rgba(37,99,235,0.25)] hover:border-primary/40",
      iconName: "FiLinkedin"
    },
    {
      platform: "Instagram",
      username: "@dipukgupta.official",
      description: "Photos from college life, hackathons, events, and setup logs.",
      url: "https://www.instagram.com/dipukgupta.official?igsh=OWJicm9pZ3c0aHZy",
      color: "shadow-[0_0_20px_rgba(236,72,153,0.25)] hover:border-pink-500/40",
      iconName: "FiInstagram"
    },
    {
      platform: "Facebook",
      username: "Dipu Kumar Gupta",
      description: "Connect with me on Facebook for updates, posts, and social interactions.",
      url: "https://facebook.com/dipu.kumar.gupta",
      color: "shadow-[0_0_20px_rgba(59,130,246,0.25)] hover:border-blue-500/40",
      iconName: "FiFacebook"
    },
    {
      platform: "YouTube",
      username: "@DipuKumarGupta",
      description: "Tech videos, project demos, and learning content on web development.",
      url: "https://youtube.com/@dhruv.rathee_official1?si=IgpMmR2NWJVEHd8b",
      color: "shadow-[0_0_20px_rgba(239,68,68,0.25)] hover:border-red-500/40",
      iconName: "FiYoutube"
    },
    {
      platform: "Twitter / X",
      username: "@Dipu31768101",
      description: "Sharing tech thoughts, coding tips, and developer community updates.",
      url: "https://twitter.com/dipukgupta",
      color: "shadow-[0_0_20px_rgba(14,165,233,0.25)] hover:border-sky-500/40",
      iconName: "FiTwitter"
    },
    {
      platform: "LeetCode",
      username: "dipugupta",
      description: "Solving DSA problems in Java — data structures, algorithms, and coding challenges.",
      url: "https://leetcode.com/u/Dipu_kumar12",
      color: "shadow-[0_0_20px_rgba(251,146,60,0.25)] hover:border-orange-500/40",
      iconName: "FiTerminal"
    }
  ] as SocialCard[],

  githubStats: {
    username: "dipu123-gupta",
    avatar: "/src/assets/profile.jpg",
    followers: 15,
    following: 20,
    reposCount: 12,
    starsCount: 5,
    pinnedProjects: [
      { name: "LMS-Management-System", desc: "Learning Management System backend + client portals.", stars: 5, language: "JavaScript" },
      { name: "LocalServiceHub", desc: "Local professional technician hiring dashboard.", stars: 4, language: "JavaScript" },
      { name: "GeoTrack-Pro", desc: "Real-time location sharing map timeline.", stars: 3, language: "JavaScript" }
    ]
  }
};

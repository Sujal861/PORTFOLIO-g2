import type { IconName } from "@/components/portfolio/icon"

export const profile = {
  name: "Sujal Gupta B",
  firstName: "Sujal",
  lastName: "Gupta",
  role: "Robotics & AI Engineer",
  location: "Bangalore, Karnataka",
  email: "Sujalgupta352@gmail.com",
  phone: "+91 861-841-6816",
  phoneHref: "tel:+918618416816",
  tagline:
    "Innovative engineering student specializing in robotics, AI, and autonomous systems. Ready to build the machines of tomorrow!",
  about: [
    "I'm an outgoing and innovative Robotics and AI engineering student with a strong foundation in robotics principles, mechanical design, and systems integration. Currently pursuing my Bachelor's degree at Bangalore Technological Institute.",
    "Proficient in Python programming, Rust Programming, Robotic perception, and Electrical engineering concepts. I have hands-on experience in developing smart robotic systems and AI-driven projects.",
  ],
  links: {
    github: "https://github.com/Sujal861",
    linkedin: "https://www.linkedin.com/in/sujalgupta352/",
    projectsFallback: "https://www.linkedin.com/in/sujalgupta352/details/projects/",
  },
} as const

export const resumePath = "/resume/Sujal_Gupta_Resume.pdf"

export interface NavSection {
  id: string
  label: string
}

export const sections: NavSection[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
]

export const facts: { label: string; value: string }[] = [
  { label: "Location", value: "Bangalore, Karnataka" },
  { label: "Degree", value: "B.E. Robotics & AI" },
  { label: "University", value: "Bangalore Technological Institute" },
  { label: "Graduating", value: "2026 (Expected)" },
  { label: "Core focus", value: "Autonomous systems, Machine learning, Intelligent robotics" },
  { label: "Languages", value: "Python, Rust, C++" },
]

export interface Experience {
  title: string
  company: string
  duration: string
  location: string
  description: string[]
  icon: IconName
}

export const experiences: Experience[] = [
  {
    title: "Student Intern",
    company: "KodNest",
    duration: "Feb 2026 – Jun 2026",
    location: "Bangalore",
    description: [
      "Engaged in a 4-month Full Stack Development Internship with industry-aligned curriculum covering Frontend (React), Backend (Java/Python), and Database Management.",
      "Learning REST APIs, system design fundamentals, and data structures while working on real-time projects.",
      "Gaining practical exposure in software engineering best practices and preparing for IT development roles in top companies.",
    ],
    icon: "code",
  },
  {
    title: "Intern",
    company: "Learners Byte",
    duration: "Jan 2026 – Jun 2026",
    location: "Hyderabad, Telangana",
    description: [
      "Participating in a 4-Month Virtual National AI Internship certified under NEAT 6.0, covering 15+ programming languages and Generative AI development.",
      "Working on Agentic AI project development with access to 10+ real-world automation tools and Expertpedia AI Adaptive Learning.",
      "Completing 3 micro-projects and 10 automation projects to earn the official Bharat Unnati AI Fellowship Certificate.",
    ],
    icon: "brain",
  },
  {
    title: "Vice Secretary",
    company: "BTI Students' Club",
    duration: "Dec 2024 – Jan 2026",
    location: "Bengaluru, Karnataka",
    description: [
      "Coordinated over 10+ student-driven technical and non-technical events, enhancing engagement and participation.",
      "Managed cross-departmental collaboration to support innovation focused activities like Ideathons and tech fests.",
    ],
    icon: "users",
  },
  {
    title: "Robotics Intern",
    company: "Kodacy",
    duration: "Feb 2025 – Mar 2025",
    location: "Bangalore",
    description: [
      "Assisted in developing and testing robotic algorithms for autonomous navigation and sensor integration.",
      "Contributed to simulation workflows using Python and ROS (Robot Operating System).",
      "Documented and presented findings weekly, gaining practical experience in real-world robotics applications.",
    ],
    icon: "bot",
  },
]

export interface Education {
  degree: string
  university: string
  duration: string
  gpa: string
  highlights: string[]
}

export const education: Education = {
  degree: "Bachelor of Engineering in Robotics & AI",
  university: "Bangalore Technological Institute",
  duration: "2022 - 2026 (Expected)",
  gpa: "8.64/10.0",
  highlights: [
    "Specialized in autonomous systems, machine learning, and intelligent robotics.",
    "Relevant coursework: Advanced Robotics, AI Algorithms, Computer Vision, Embedded Systems.",
    "Actively participated in robotics club and inter-university hackathons.",
  ],
}

export interface ProjectImage {
  src: string
  alt: string
  caption: string
}

export interface ProjectVideo {
  src: string
  type: string
  caption: string
}

export interface Project {
  title: string
  description: string
  tech: string[]
  icon: IconName
  category: string
  link?: string
  images?: ProjectImage[]
  videos?: ProjectVideo[]
}

export const projects: Project[] = [
  {
    title: "TriPUS Store",
    description:
      "E‑commerce application showcasing a modern store experience with product browsing, cart, and checkout flows.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    icon: "shopping-cart",
    category: "Web App",
    link: "https://github.com/Sujal861/Tripus-Store.git",
  },
  {
    title: "R C Robot (Kalabhairav)",
    description:
      "Designed and built a remote-controlled robotic system, integrating advanced mechanical and electronic components. Led team presentation at university technical symposiums.",
    tech: ["Arduino", "Mechanical Design", "Electronics", "C++"],
    icon: "bot",
    category: "Robotics",
  },
  {
    title: "Smart Monitoring System",
    description:
      "Developed an IoT-based monitoring solution using Arduino for real-time data collection and environmental analysis with wireless connectivity.",
    tech: ["Arduino", "IoT", "Python", "Sensors"],
    icon: "monitor",
    category: "IoT",
  },
  {
    title: "The Best AI Mentor",
    description:
      "AI-powered wearable application that listens continuously and provides real-time personalized advice via in-app notifications using generative AI techniques.",
    tech: ["TypeScript", "AI/ML", "Mobile Dev", "Generative AI"],
    icon: "brain",
    category: "AI/ML",
    link: "https://github.com/Sujal861/Omi-Mentor.git",
  },
  {
    title: "Hiring AI Platform",
    description:
      "Collaborated on an AI-driven recruitment platform to optimize candidate selection processes with automated resume screening and ML algorithms.",
    tech: ["Machine Learning", "Frontend", "Backend", "AI"],
    icon: "users",
    category: "AI/ML",
  },
  {
    title: "AMR-Simulation",
    description:
      "Advanced Autonomous Mobile Robot simulation project featuring path planning, obstacle avoidance, and navigation algorithms. Implemented comprehensive robotics simulation environment for testing AMR capabilities using Bullet Physics engine.",
    tech: ["ROS", "Python", "Simulation", "Path Planning", "Robotics", "Bullet Physics"],
    icon: "bot",
    category: "Robotics",
    link: "https://github.com/Sujal861/AMR-Simulation.git",
    images: [
      {
        src: "/images/projects/amr-simulation-1.png",
        alt: "AMR Robot navigating in 3D simulation environment with obstacle avoidance",
        caption: "Autonomous navigation with obstacle detection",
      },
      {
        src: "/images/projects/amr-simulation-2.png",
        alt: "AMR Robot demonstrating path planning capabilities",
        caption: "Advanced path planning algorithms in action",
      },
      {
        src: "/images/projects/amr-simulation-3.png",
        alt: "Bullet Physics ExampleBrowser interface showing robotics control simulation",
        caption: "Full simulation environment with physics engine",
      },
    ],
  },
  {
    title: "Web Watch Phish",
    description:
      "Advanced phishing detection and web security monitoring system built during ChipChamps AMUHACKS4.0. Features real-time URL analysis, machine learning-based threat detection, and comprehensive security reporting for enhanced web browsing safety.",
    tech: ["Python", "Machine Learning", "Web Security", "Flask", "JavaScript", "Cybersecurity"],
    icon: "shield",
    category: "Cybersecurity",
    link: "https://github.com/Sujal861/ChipChamps_AMUHACKS4.0.git",
    images: [
      {
        src: "/images/projects/web-watch-phish-1.png",
        alt: "Web Watch Phish cybersecurity interface showing URL safety checker and threat detection features",
        caption: "Advanced AI-powered phishing detection with real-time monitoring",
      },
    ],
  },
  {
    title: "Webots Intelligent Navigation",
    description:
      "Built and tuned behaviors for the e-puck robot in Webots, demonstrating autonomous navigation and sensor-driven control.",
    tech: ["Webots", "C", "Robotics", "Sensors"],
    icon: "bot",
    category: "Robotics",
    link: "https://www.linkedin.com/posts/sujalgupta352_robotics-webots-epuck-activity-7377773374900486144-igbg?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEAPEqwBeIO75JqhpmqPEECNHh_RcopKisM",
    videos: [
      {
        src: "/videos/webots-intelligent-navigation.mp4",
        type: "video/mp4",
        caption: "Autonomous navigation demo in Webots (e-puck)",
      },
    ],
  },
  {
    title: "Webots line following",
    description:
      "Created automation workflows and robot task orchestration in Webots with repeatable simulations and structured behaviors.",
    tech: ["Webots", "Automation", "Python", "Simulation"],
    icon: "cog",
    category: "Robotics",
    link: "https://www.linkedin.com/posts/sujalgupta352_robotics-automation-webots-activity-7375047524149071872-mLRj?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEAPEqwBeIO75JqhpmqPEECNHh_RcopKisM",
    videos: [
      {
        src: "/videos/webots-line-following.mp4",
        type: "video/mp4",
        caption: "Line following automation demo in Webots",
      },
    ],
  },
  {
    title: "Quadruped Robot (Spot‑Inspired!)",
    description:
      "Modeled robotic assemblies and parts in Autodesk Fusion 360, exploring constraints and manufacturable geometry for mechanisms.",
    tech: ["Fusion 360", "CAD", "Mechanical Design"],
    icon: "wrench",
    category: "Mechanical Design",
    link: "https://www.linkedin.com/posts/sujalgupta352_roboticsdesign-mechanicalengineering-fusion360-activity-7370520603805675520-no-e?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEAPEqwBeIO75JqhpmqPEECNHh_RcopKisM",
    videos: [
      {
        src: "/videos/quadruped-spot-inspired.mp4",
        type: "video/mp4",
        caption: "Quadruped gait and articulation showcase",
      },
    ],
  },
  {
    title: "TurtleBot3 ROS Navigation",
    description:
      "Embarked on first robotics adventure with ROS and TurtleBot3 using ROS Noetic, Gazebo simulation, and slam_toolbox. Developed autonomous navigation and mapping capabilities demonstrating real-time robotic systems and independent environment exploration.",
    tech: ["ROS", "TurtleBot3", "Gazebo", "SLAM", "slam_toolbox", "Robotics"],
    icon: "bot",
    category: "Robotics",
    link: "https://www.linkedin.com/posts/sujalgupta352_ros-robotics-turtlebot3-activity-7386867800927248384-WXvx?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEAPEqwBeIO75JqhpmqPEECNHh_RcopKisM",
    videos: [
      {
        src: "/videos/turtlebot3-ros-navigation.mp4",
        type: "video/mp4",
        caption: "TurtleBot3 autonomous navigation with SLAM in Gazebo",
      },
    ],
  },
  {
    title: "Custom DWA Local Planner - TurtleBot3",
    description:
      "Successfully developed and integrated a custom Dynamic Window Approach (DWA) local planner from scratch for TurtleBot3 in ROS2 Humble, running in Gazebo simulation and real-world conditions. Advanced expertise in motion planning, trajectory prediction, cost function design, ROS2 node development, and autonomous navigation with adaptive planning algorithms.",
    tech: ["ROS2", "TurtleBot3", "DWA", "Gazebo", "RViz", "Motion Planning", "C++"],
    icon: "bot",
    category: "Robotics",
    link: "https://www.linkedin.com/posts/sujalgupta352_successfully-developed-and-integrated-a-custom-activity-7390761837262409728-dZ9Z?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEAPEqwBeIO75JqhpmqPEECNHh_RcopKisM",
    videos: [
      {
        src: "/videos/turtlebot3-dwa-planner.mp4",
        type: "video/mp4",
        caption: "Custom DWA planner navigation in Gazebo and real-world",
      },
    ],
  },
]

export interface Skill {
  name: string
  level: number
  icon: IconName
}

export const skills: Skill[] = [
  { name: "Python", level: 90, icon: "code" },
  { name: "C++", level: 85, icon: "code" },
  { name: "Robotic Perception", level: 88, icon: "eye" },
  { name: "Mechanical Design", level: 82, icon: "wrench" },
  { name: "Arduino", level: 90, icon: "cpu" },
  { name: "ROS", level: 75, icon: "bot" },
  { name: "Fusion 360", level: 80, icon: "wrench" },
  { name: "Electrical Engineering", level: 85, icon: "zap" },
]

export const bonusSkills: { name: string; icon: IconName }[] = [
  { name: "Machine Learning", icon: "brain" },
  { name: "Computer Vision", icon: "eye" },
  { name: "IoT Development", icon: "wifi" },
  { name: "3D Modeling", icon: "layers" },
  { name: "Circuit Design", icon: "zap" },
  { name: "Embedded Systems", icon: "cpu" },
  { name: "Data Analysis", icon: "database" },
  { name: "Project Management", icon: "users" },
]

export interface Certification {
  name: string
  organization: string
  date: string
  level: string
  category: string
  description: string
  image: string
  link?: string
}

export const certifications: Certification[] = [
  {
    name: "Robotics Virtual Internship Certificate",
    organization: "Kodacy & SPACE",
    date: "Feb 2025",
    level: "Professional",
    category: "Robotics",
    description:
      "Successfully completed a 15-day virtual internship program on 'ROBOTICS' conducted by KODACY in association with Scientific Platforms And Cosmic Explorations (SPACE). Gained hands-on experience in robotics fundamentals and practical applications.",
    image: "/images/certificates/kodacy-robotics-internship.png",
  },
  {
    name: "Build Real World AI Applications with Gemini and Imagen",
    organization: "Google Cloud",
    date: "2024",
    level: "Introductory",
    category: "AI Development",
    description:
      "Google Cloud skill badge for building real-world AI applications using Gemini and Imagen technologies. Covers introductory concepts in Machine Learning & AI application development.",
    image: "/images/certificates/google-gemini-imagen-real-world.png",
  },
  {
    name: "Develop GenAI Apps with Gemini and Streamlit",
    organization: "Google Cloud",
    date: "2024",
    level: "Intermediate",
    category: "App Development",
    description:
      "Intermediate-level Google Cloud skill badge for developing generative AI applications using Gemini API and Streamlit framework. Focuses on practical implementation of GenAI solutions.",
    image: "/images/certificates/google-gemini-streamlit-apps.png",
  },
  {
    name: "MoE's Innovation Ambassador (IA) Training - Foundation Level",
    organization: "Ministry of Education, India",
    date: "2024",
    level: "Foundation",
    category: "Innovation & Leadership",
    description:
      "Foundation level training program focusing on innovation methodologies and leadership in educational technology as part of MoE's Innovation Cell & AICTE initiative.",
    image: "/images/certificates/moe-innovation-ambassador-foundation.png",
  },
  {
    name: "MoE's Innovation Ambassador (IA) Training - Advanced Level",
    organization: "Ministry of Education, India",
    date: "2024",
    level: "Advanced",
    category: "Innovation & Leadership",
    description:
      "Advanced level Innovation Ambassador training program focusing on innovation methodologies and leadership in educational technology as part of MoE's Innovation Cell & AICTE initiative.",
    image: "/images/certificates/moe-innovation-ambassador-advanced.png",
  },
  {
    name: "MoE's Innovation Ambassador (IA) Training - Advanced Level 2",
    organization: "Ministry of Education, India",
    date: "2024",
    level: "Advanced",
    category: "Innovation & Leadership",
    description:
      "Second advanced level Innovation Ambassador certification demonstrating continued excellence in innovation leadership and educational technology advancement through MoE's comprehensive training program.",
    image: "/images/certificates/moe-innovation-ambassador-advanced-2.png",
  },
  {
    name: "Generative AI Model Development",
    organization: "NxtWave",
    date: "2024",
    level: "Professional",
    category: "Artificial Intelligence",
    description:
      "Advanced certification in developing and implementing generative AI models and applications through hands-on workshop 'AI for Students: Build Your Own Generative AI Model'.",
    image: "/images/certificates/nxtwave-generative-ai.png",
  },
  {
    name: "Mechanics and Control of Robotic Manipulator",
    organization: "NPTEL - IIT Palakkad",
    date: "Jul-Sep 2024",
    level: "Advanced",
    category: "Robotics",
    description:
      "NPTEL certification in robotic manipulator mechanics, kinematics, and control systems with consolidated score of 47%. 8-week comprehensive course covering advanced robotics concepts.",
    image: "/images/certificates/nptel-robotics-manipulators.png",
  },
  {
    name: "Prompt Design in Vertex AI",
    organization: "Google Cloud",
    date: "2024",
    level: "Professional",
    category: "AI/ML",
    description:
      "Google Cloud certification focusing on effective prompt engineering and AI model optimization using Vertex AI platform.",
    image: "/images/certificates/google-vertex-ai-prompt.png",
  },
  {
    name: "Comparative Analysis of Converter Techniques for Ripple Reduction",
    organization: "Zigma Medicare India",
    date: "Sep 2024",
    level: "Research",
    category: "Electrical Engineering",
    description:
      "Research-based certification focusing on power electronics and converter optimization techniques presented at International Conference on Engineering and Technology.",
    image: "/images/certificates/zigma-medicare-converter-techniques.png",
  },
  {
    name: "ROBORIKISHI Competition Participation",
    organization: "National Institute of Engineering",
    date: "Dec 2023",
    level: "Competition",
    category: "Robotics",
    description:
      "Certificate of participation in ROBORIKISHI, a national level robotics competition organized by Robotics Club @ NIE, demonstrating practical robotics skills and innovation.",
    image: "/images/certificates/roborikishi-participation.png",
  },
  {
    name: "Advanced Robotics Applications",
    organization: "NPTEL - IIT Kanpur",
    date: "Feb-Apr 2025",
    level: "Advanced",
    category: "Robotics",
    description:
      "NPTEL Elite certification in advanced robotics applications with consolidated score of 66%. Comprehensive 8-week course covering cutting-edge robotics applications and implementation strategies.",
    image: "/images/certificates/advanced-robotics-nptel.png",
  },
  {
    name: "TCS iON Career Edge - Young Professional",
    organization: "Tata Consultancy Services",
    date: "May 2025",
    level: "Professional",
    category: "Career Development",
    description:
      "Comprehensive professional development certification covering Communication Skills, Presentation Skills, Career Guidance, Resume Writing, Interview Skills, Business Etiquette, and IT Foundational Skills.",
    image: "/images/certificates/tcs-career-edge-certificate.png",
  },
  {
    name: "Robo-AI: A 45 Days Industrial Training Program",
    organization: "MyEquation Education",
    date: "Oct 2025",
    level: "Professional",
    category: "Robotics",
    description:
      "Certificate of Participation for completing the Robo-AI industrial training program on robotics automation and software simulation with AI.",
    image: "/images/certificates/myequation-robo-ai-appreciation.png",
    link: "https://learn.myequation.in/verify/891096",
  },
  {
    name: "Getting Started with MongoDB Atlas",
    organization: "MongoDB, Inc",
    date: "Jan 2026",
    level: "Introductory",
    category: "Database Management",
    description:
      "Proof of completion for successfully completing the 'Getting Started with MongoDB Atlas' course. Comprehensive introduction to MongoDB Atlas cloud database platform, cluster management, and database operations.",
    image: "/images/certificates/mongodb-atlas.png",
  },
]

export const certificationCategories = [
  "All",
  "Artificial Intelligence",
  "Robotics",
  "AI/ML",
  "Innovation & Leadership",
  "Database Management",
  "Electrical Engineering",
  "Career Development",
  "AI Development",
  "App Development",
]

export const tickerItems = [
  "Autonomous navigation",
  "ROS / ROS2",
  "Computer vision",
  "Machine learning",
  "Mechanical design",
  "IoT & embedded systems",
  "Arduino",
  "Python & C++",
  "Fusion 360",
  "Generative AI",
]

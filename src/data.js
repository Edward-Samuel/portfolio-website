export const profile = {
  firstName: "Edward",
  lastName: "Samuel L",
  initials: "ES",
  photo: "/edward-samuel-profile.jpeg",
  tagline:
    "Junior AI/ML Developer @JustoGlobal | LLM, RAG & Agentic AI | CIT ’26",
  email: "edwardsamuel9697@gmail.com",
  location: "Coimbatore, Tamil Nadu, India",
  linkedIn: "https://www.linkedin.com/in/edwardsamuel13",
  github: "https://github.com/Edward-Samuel",
  youtube: "https://www.youtube.com/@samsworld19-w2l",
  resume:
    "https://drive.google.com/file/d/1-Mc8bQ8g-5_y4VKQY0BDGsVhfatGDqiw/view?usp=sharing",
  resumeDownload:
    "https://drive.google.com/uc?export=download&id=1-Mc8bQ8g-5_y4VKQY0BDGsVhfatGDqiw",
  resumeFallback: "/Profile.pdf",
  summary:
    "AI/ML Developer experienced in building LLM-powered applications, multi-agent systems, RAG pipelines, and intelligent automation workflows. Skilled in AI model integration, vector databases, and backend development for real-world AI solutions.\n\nB.Tech graduate in Artificial Intelligence and Data Science from Coimbatore Institute of Technology (CIT ’26, CGPA 8.99), with hands-on work spanning document analysis, regulatory compliance, semantic video search, healthcare AI assistants, computer vision, and full-stack web engineering.",
};

export const greetings = [
  "Hello",
  "வணக்கம்",
  "नमस्ते",
  "Bonjour",
  "Hola",
  "Konnichiwa",
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const bio = {
  paragraph: profile.summary,
  education: {
    degree: "B.Tech. Artificial Intelligence and Data Science",
    college: "Coimbatore Institute of Technology",
    duration: "2022 – 2026 · CGPA: 8.99",
  },
};

export const skills = [
  {
    category: "Programming",
    items: [
      "Python",
      "SQL",
      "Shell Scripting",
      "JavaScript / TypeScript",
      "Java",
    ],
  },
  {
    category: "AI / ML",
    items: [
      "RAG",
      "NLP",
      "Computer Vision (CNN, ResNet, ViT)",
      "LLMs",
      "MCP",
      "Agentic AI",
      "Prompt Engineering",
      "BERT",
      "Workflow Automation (n8n)",
    ],
  },
  {
    category: "Databases & Vector Stores",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Qdrant",
      "Pinecone",
    ],
  },
  {
    category: "Frameworks & Tools",
    items: [
      "FastAPI",
      "Flask",
      "React",
      "Node.js / Express",
      "Grafana",
      "REST APIs",
      "OAuth 2.0",
      "Git / GitHub",
      "Chrome Extension Development",
    ],
  },
  {
    category: "Certifications & Achievements",
    items: [
      "SQL and Relational Database 101 by IBM",
      "Data Analysis with Python",
      "Department-level Hackathon: Secured 3rd place",
    ],
  },
];

export const experiences = [
  {
    role: "Junior AI/ML Developer",
    company: "JustoGlobal",
    duration: "August 2026 – Present",
    location: "Coimbatore",
    description:
      "Developed LLM-powered AI applications using RAG, prompt engineering, and workflow automation.\n\nBuilt AI-driven document analysis and regulatory compliance systems.\n\nImplemented automated web crawling, embeddings, and vector indexing pipelines.\n\nDeveloped AI backend services with FastAPI, PostgreSQL, Redis, Qdrant, and n8n.",
  },
  {
    role: "Data Scientist Intern",
    company: "JustoGlobal",
    duration: "February 2026 – July 2026",
    location: "Coimbatore",
    description:
      "Configured Grafana dashboards and alerts to detect bot attacks and anomalous traffic in real time.\n\nTrained and optimized ML models for content moderation to filter out NSFW content.\n\nImplemented video ingestion, semantic search, and natural language querying over YouTube and enterprise video content.",
  },
  {
    role: "Full Stack AI Developer",
    company: "Swinburne University of Technology Sarawak Campus",
    duration: "July 2025 – June 2026",
    location: "",
    description:
      "Developed MediBot, an Agentic AI healthcare assistant with 6 specialized AI agents supporting 13 languages and voice interaction.\n\nIntegrated Gemini, Pinecone, and Tavily for RAG-based medical information retrieval and real-time web search.\n\nAutomated 3 appointment management operations (booking, rescheduling, and cancellation) using the Google Calendar API and OAuth 2.0.",
  },
  {
    role: "Mini Project – iCliniq",
    company: "Orane Healthcare India Pvt Ltd",
    duration: "August 2024 – April 2025",
    location: "",
    description:
      "Attained 95.6% diagnostic accuracy using hybrid ML and rule-based logic over symptom and EHR/EMR data.\n\nLeveraged pre-trained BERT models for real-time symptom analysis, improving speed by 30%.",
  },
  {
    role: "Software Developer Internship",
    company: "M/s LOFTY AGROTECH",
    duration: "January 2025 – February 2025",
    location: "",
    description:
      "Delivered 97% test accuracy using CNN (ResNet) and Vision Transformer (ViT) models on a dataset of 1,200+ paddy leaf images.\n\nCut manual disease diagnosis time by 80% through automated inference.",
  },
  {
    role: "Mini Project – Samsung PRISM",
    company: "Samsung R&D Institute India – Bangalore",
    duration: "July 2024 – February 2025",
    location: "",
    description:
      "Implemented ML algorithms achieving 96% accuracy in isolating primary webpage content from ads and noise.\n\nEnhanced readability and accessibility for 1,000+ test users by removing irrelevant UI components.\n\nMinimized average page load clutter by 85%, improving focus and user experience.",
  },
  {
    role: "Intern – Intel Unnati",
    company: "Intel Labs",
    duration: "May 2024 – July 2024",
    location: "",
    description:
      "Enhanced tracking precision by 18% using the Haversine formula with 1-second interval location updates.\n\nRecorded 96.3% efficiency in toll calculation across 500+ test scenarios, including multi-zone travel.\n\nLowered manual intervention by 90%, automating vehicle registration, toll deduction, and alert generation.",
  },
];

export const projects = [
  {
    title: "RAG-Based Chatbot",
    description:
      "Production-grade multi-source RAG chatbot powered by Google Gemma (gemma-4-26b-a4b-it) and Gemini embeddings with automatic quota fallback. Supports PDF, TXT, DOCX, CSV, XLSX, web URLs, pasted text, and multilingual YouTube transcripts with per-user Pinecone Serverless namespaces, Firestore chat history, and SSE token streaming.",
    tags: [
      "Python",
      "FastAPI",
      "React",
      "Gemma",
      "Gemini Embeddings",
      "Pinecone",
      "Firestore",
      "SSE",
    ],
    icon: "FaRobot",
    overview: {
      src: "/project-overviews/rag-chatbot-ui.png",
      alt: "RAG-Based Chatbot dark-mode interface showing chat history, Q&A panel, and document manager",
      fit: "cover",
      label: "Live UI",
    },
    github: "https://github.com/Edward-Samuel/RAG-based-chatbot",
    live: "https://rag-based-chatbot-seven.vercel.app/",
  },
  {
    title: "MediBot – Agentic AI Healthcare Assistant",
    description:
      "Healthcare AI assistant with 6 specialized AI agents supporting 13 languages and voice interaction. Integrates Gemini, Pinecone, and Tavily for RAG-based medical retrieval and real-time web search, and automates booking, rescheduling, and cancellation via Google Calendar API and OAuth 2.0.",
    tags: [
      "Agentic AI",
      "Gemini",
      "Pinecone",
      "Tavily",
      "RAG",
      "Google Calendar API",
      "OAuth 2.0",
    ],
    icon: "FaStethoscope",
    overview: {
      src: "/project-overviews/medibot-logo.png",
      alt: "MediBot AI Medical Assistant Platform logo",
      fit: "contain",
      label: "Project logo",
    },
    client: {
      name: "Swinburne University of Technology Sarawak Campus",
      logo: "/client-logos/swinburne.svg",
      alt: "Swinburne University of Technology Sarawak Campus logo",
    },
    github:
      "https://github.com/Edward-Samuel/MediBot_AI-Medical-Assistant-Platform",
    live: "https://medi-bot-ai-medical-assistant-platf.vercel.app/",
  },
  {
    title: "Holistic Differential Diagnosis System Using EHR/EMR Data",
    description:
      "Attained 95.6% diagnostic accuracy using hybrid ML and rule-based logic over symptom and EHR/EMR data. Leveraged pre-trained BERT models for real-time symptom analysis, improving speed by 30%.",
    tags: ["Python", "BERT", "NLP", "Machine Learning", "FastAPI", "MongoDB"],
    icon: "FaUserMd",
    overview: {
      src: "/project-overviews/icliniq-logo.jpg",
      alt: "iCliniq Holistic Differential Diagnosis System logo",
      fit: "contain",
      label: "Project logo",
    },
    client: {
      name: "Orane Healthcare / iCliniq",
      logo: "/client-logos/icliniq.svg",
      alt: "iCliniq logo",
    },
    github:
      "https://github.com/Edward-Samuel/Holistic-Differential-Diagnosis-System-Using-EHR-EMR-Data",
  },
  {
    title: "Plant Disease Classification Using Deep Learning",
    description:
      "Delivered 97% test accuracy using CNN (ResNet) and Vision Transformer (ViT) models on a dataset of 1,200+ leaf images, cutting manual disease diagnosis time by 80% through automated inference.",
    tags: ["Python", "CNN", "ResNet", "Vision Transformer", "Deep Learning"],
    icon: "FaLeaf",
    overview: {
      src: "/project-overviews/plant-disease-plot.png",
      alt: "Training accuracy and loss plots for the plant disease classifier",
      fit: "contain",
      label: "Training plots",
    },
    client: {
      name: "Lofty Agrotech",
      logo: "/client-logos/lofty.png",
      alt: "Lofty Agrotech logo",
    },
    github: "https://github.com/Edward-Samuel/Plant-disease-classifier",
  },
  {
    title: "Webpage Article Detection and Simplified View (Samsung PRISM)",
    description:
      "ML algorithms achieving 96% accuracy in isolating primary content from ads and noise. Enhanced readability for 1,000+ test users and minimized average page load clutter by 85% via a Chrome extension.",
    tags: [
      "Python",
      "Machine Learning",
      "Feature Engineering",
      "Web Crawling",
      "DOM Parsing",
      "Chrome Extension",
    ],
    icon: "FaChrome",
    overview: {
      src: "/project-overviews/webpage-icon.png",
      alt: "Webpage Readability Chrome extension icon",
      fit: "contain",
      label: "Extension icon",
    },
    client: {
      name: "Samsung R&D Institute India",
      logo: "/client-logos/samsung.svg",
      alt: "Samsung logo",
    },
    github:
      "https://github.com/Edward-Samuel/Webpage_article_detection_and_Simplified_view_using_AI_ML",
  },
  {
    title: "GPS Toll-Based System Simulation Using Python",
    description:
      "Enhanced tracking precision by 18% using the Haversine formula with 1-second interval updates. Recorded 96.3% efficiency across 500+ multi-zone test scenarios and lowered manual intervention by 90%.",
    tags: ["Python", "Flask", "Geopy", "Folium", "MySQL", "HTML", "Jinja2"],
    icon: "FaMapMarkedAlt",
    overview: {
      src: "/project-overviews/gps-toll-overview.svg",
      alt: "Conceptual diagram of a GPS-mapped route passing through a toll gate",
      fit: "cover",
      label: "Conceptual overview",
    },
    client: {
      name: "Intel Unnati (Intel)",
      logo: "/client-logos/intel.svg",
      alt: "Intel logo",
    },
    github:
      "https://github.com/Edward-Samuel/GPS_Toll_based_simulation_in_python",
  },
];

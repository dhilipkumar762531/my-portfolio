/**
 * Centralized Portfolio Data & Configuration
 * -----------------------------------------------------------------------------
 * Edit this file to update personal info, social URLs, projects, skills,
 * education entries, certification image, and future additions without touching
 * HTML markup.
 *
 * NOTE: Do not leave fake URLs here. Empty strings automatically render as
 * clean configurable/copyable items rather than broken links.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "DhilipK",
    name: "Dhilip Kumar K",
    heroFirst: "DHILIP",
    heroLast: "KUMAR",
    roles: ["Web Developer.", "Java Developer."],
    title: "Junior Web Developer | Java Developer",
    heroDescription:
      "Turning ideas into digital experiences through creative design, clean code, and problem-solving.",
    tagline: "DHILIP K — WHERE CREATIVITY MEETS CODE.",
    footerNote: "Designed and developed with curiosity and code.",
    languages: ["English", "Tamil"],
    // Optional profile photo path, e.g. "assets/images/profile.jpg"
    profileImage: "",
    profileImageAlt: "Portrait of Dhilip Kumar K",
    contact: {
      email: "dhilipkumar762531@gmail.com",
      githubUsername: "dhilipkumar762531",
      // Paste your exact GitHub profile URL when ready, e.g. "https://github.com/your-handle"
      githubUrl: "",
      linkedinName: "Dhilipkumar",
      // Paste your exact LinkedIn profile URL when ready, e.g. "https://www.linkedin.com/in/your-slug"
      linkedinUrl: "",
      locationLabel: "Tamil Nadu, India",
      degreeSummary: "B.E. CSE (2022–2026)"
    }
  },

  /**
   * Core skills strictly sourced from resume (grouped into clear categories).
   * No invented proficiency percentages.
   */
  coreSkills: [
    {
      id: "languages",
      category: "Programming Languages",
      code: "01",
      summary: "Strong foundation in object-oriented logic, problem-solving, and structured programming.",
      items: [
        {
          name: "Java",
          badge: "OOP",
          note: "Object-oriented programming, core Java syntax, and structured application logic."
        },
        {
          name: "Python",
          badge: "Scripting & AI",
          note: "General scripting, data handling, and machine learning project development."
        },
        {
          name: "C",
          badge: "Core CS",
          note: "Procedural programming fundamentals, memory awareness, and algorithmic thinking."
        }
      ]
    },
    {
      id: "web",
      category: "Web Development",
      code: "02",
      summary: "Building responsive, accessible, and interactive user interfaces with clean web standards.",
      items: [
        {
          name: "HTML",
          badge: "Structure",
          note: "Semantic HTML5 markup engineered for accessibility and clear document hierarchy."
        },
        {
          name: "CSS",
          badge: "Design",
          note: "Modern CSS3 layouts, Flexbox, Grid, custom properties, and responsive motion."
        },
        {
          name: "JavaScript",
          badge: "Logic",
          note: "Vanilla ES6+ DOM manipulation, interactive UI state, and modular frontend code."
        }
      ]
    },
    {
      id: "databases",
      category: "Databases",
      code: "03",
      summary: "Working with both document-based NoSQL collections and structured relational schemas.",
      items: [
        {
          name: "MongoDB",
          badge: "NoSQL",
          note: "Document-oriented database modeling for flexible JSON-like application data."
        },
        {
          name: "MySQL",
          badge: "SQL",
          note: "Relational database tables, structured querying, and normalized data storage."
        }
      ]
    },
    {
      id: "tools",
      category: "Development Tools",
      code: "04",
      summary: "Everyday tools supporting version control, collaboration, and clean editing workflows.",
      items: [
        {
          name: "GitHub",
          badge: "Version Control",
          note: "Repository hosting, source versioning, and collaborative software workflows."
        },
        {
          name: "Visual Studio Code",
          badge: "IDE",
          note: "Lightweight code authoring, debugging, extensions, and multi-language workspace."
        }
      ]
    }
  ],

  /**
   * Additional technologies explicitly used in the academic cybersecurity project.
   * Kept visibly distinct from core everyday skills.
   */
  projectTechnologies: [
    {
      name: "Flask",
      domain: "Backend",
      note: "Python micro-framework used in the academic project."
    },
    {
      name: "Scikit-learn",
      domain: "ML",
      note: "Used for Random Forest-based threat classification."
    },
    {
      name: "TensorFlow",
      domain: "Deep Learning",
      note: "Deep learning framework supporting sequence modeling."
    },
    {
      name: "Keras",
      domain: "Neural Networks",
      note: "High-level API used to construct the LSTM architecture."
    },
    {
      name: "Docker",
      domain: "Containers",
      note: "Containerized packaging for consistent project environments."
    },
    {
      name: "Kubernetes",
      domain: "Orchestration",
      note: "Container orchestration for cloud-oriented deployment concepts."
    },
    {
      name: "ELK Stack",
      domain: "Observability",
      note: "Log aggregation and security event analysis pipeline."
    },
    {
      name: "Google Cloud",
      domain: "Cloud",
      note: "Cloud platform context explored in the academic project."
    },
    {
      name: "Microsoft Azure",
      domain: "Cloud",
      note: "Cloud platform context explored in the academic project."
    }
  ],

  /**
   * Reusable project registry. Add new objects here to render additional projects
   * automatically in the Projects section.
   */
  projects: [
    {
      id: "cyber-incident-detection",
      index: "01",
      tag: "Featured Academic Project",
      category: "AI & Cloud Cybersecurity",
      title: "AI-Powered Cyber Incident Detection & Response System",
      description:
        "An AI-powered cybersecurity solution designed to detect and respond to potential cyber threats in cloud environments using Machine Learning and Deep Learning techniques.",
      features: [
        "Network Traffic Classification",
        "Web Intrusion Detection",
        "Malware Analysis",
        "Random Forest-based detection",
        "LSTM-based deep learning",
        "Model optimization to reduce false positives"
      ],
      technologies: [
        "Python",
        "Flask",
        "Scikit-learn",
        "TensorFlow/Keras",
        "Docker",
        "Kubernetes",
        "ELK Stack",
        "Google Cloud",
        "Microsoft Azure"
      ],
      // Add verified repository or live URLs here when available.
      githubUrl: "",
      liveUrl: "",
      visualType: "cyber-network"
    }
  ],

  education: [
    {
      period: "2022–2026",
      degree: "B.E. Computer Science and Engineering",
      institution: "University College of Engineering, Tindivanam",
      metricLabel: "CGPA",
      metricValue: "7.43",
      current: true
    },
    {
      period: "2022",
      degree: "HSC (Higher Secondary Certificate)",
      institution: "Holy Angel Matric Higher Secondary School, Rettanai",
      metricLabel: "Score",
      metricValue: "86.83%",
      current: false
    },
    {
      period: "2020",
      degree: "SSLC (Secondary School Leaving Certificate)",
      institution: "Holy Angel Matric Higher Secondary School, Rettanai",
      metricLabel: "Score",
      metricValue: "86.6%",
      current: false
    }
  ],

  certification: {
    title: "Salesforce Developer",
    issuer: "Naan Mudhalvan",
    label: "Official Credential",
    driveLabel: "Salesforce_Certificates",
    driveUrl: "https://drive.google.com/drive/folders/15GP0fxW1vM0lWW-h5EwRZCKF5_lq4vuH",
    // Optional direct certificate image path (leave empty to display the Drive card)
    imagePath: "",
    imageAlt: "Salesforce Developer – Naan Mudhalvan Certificate"
  },

  interests: [
    { label: "Exploring Artificial Intelligence", symbol: "AI" },
    { label: "Listening to podcasts", symbol: "02" },
    { label: "Playing cricket", symbol: "03" },
    { label: "Playing carrom", symbol: "04" }
  ],

  strengths: [
    "Communication",
    "Teamwork",
    "Problem-solving",
    "Quick learner",
    "Time management"
  ]
};

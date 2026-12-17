
import { useState } from "react";
import "./App.css";

const skills = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "SQL"],
  },
  {
    title: "Web Technologies",
    items: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js"],
  },
  {
    title: "Frameworks",
    items: ["FastAPI", "Flask"],
  },
  {
    title: "AI & Machine Learning",
    items: ["TensorFlow", "OpenCV", "LLM APIs"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Jupyter Notebook"],
  },
  {
    title: "Core Concepts",
    items: ["Data Structures", "OOP", "DBMS"],
  },
];

const projects = [
  {
    number: "01",
    title: "AI-Powered Smart Farming Assistant",
    category: "AI / Machine Learning",
    period: "Feb 2026 – Present",
    description:
      "An AI-powered web platform designed to support farmers with crop disease and pest detection using computer vision.",
    features: [
      "Crop disease identification using deep learning",
      "Weather API integration",
      "Multilingual chatbot for farmers",
    ],
    technologies: ["Python", "React.js", "TensorFlow", "OpenCV", "MySQL"],
  },
  {
    number: "02",
    title: "Intelligent Imaging Report Generation Platform",
    category: "AI / Backend Development",
    period: "Aug 2025 – Dec 2025",
    description:
      "A platform developed to streamline clinical imaging report generation through data processing and intelligent report automation.",
    features: [
      "Diagnostic data parsing and processing",
      "Backend REST API development",
      "LLM API integration for report generation",
    ],
    technologies: ["Python", "FastAPI", "Flask", "LLM APIs"],
  },
];

const achievements = [
  {
    title: "Second Runner-Up – DataSphere '26",
    description:
      "National-Level 24-Hour Datathon, Sathyabama Institute of Science & Technology, Chennai.",
    icon: "🏆",
  },
  {
    title: "Top 5 – Smartathon 2026",
    description:
      "Shortlisted among 250+ teams at St. Joseph's College of Engineering.",
    icon: "🥇",
  },
  {
    title: "Winner – Technical PPT Presentation",
    description: "PI Event, Sri Manakula Vinayagar Engineering College.",
    icon: "🎖️",
  },
  {
    title: "Saveetha University Hackathon",
    description:
      "Represented the institution as a hackathon participant in 2025.",
    icon: "💡",
  },
];

const certifications = [
  "NPTEL – The Joy of Computing Using Python",
  "Cisco – Python Essentials",
  "Infosys Springboard – Basics of Python",
  "Deloitte – Technology Virtual Experience Program",
];

const certificateImages = [
  {
    image: "/certificates/infosys-python1.png",
    title: "Infosys Springboard",
    description: "Python Certification",
  },
  {
    image: "/certificates/infosys-python.png",
    title: "Introduction to Python",
    description: "Course Completion – Infosys Springboard",
  },
  {
    image: "/certificates/claude-101.png",
    title: "Claude 101",
    description: "Certificate of Completion – Anthropic",
  },
  {
    image: "/certificates/ai-fluency-capabilities.png",
    title: "AI Fluency",
    description: "AI Capabilities & Limitations – Anthropic",
  },
  {
    image: "/certificates/ai-fluency-students.png",
    title: "AI Fluency for Students",
    description: "Certificate of Completion – Anthropic",
  },
  {
    image: "/certificates/nptel-python.png",
    title: "NPTEL",
    description: "The Joy of Computing Using Python",
  },
  {
    image: "/certificates/pi-day-certificate.jpg",
    title: "Pi Day Certificate",
    description: "Participation and recognition",
  },
  {
    image: "/certificates/simats.jpg",
    title: "SIMATS",
    description: "Certificate of Recognition",
  },
  {
    image: "/certificates/smartathon.png",
    title: "Smartathon",
    description: "Achievement Certificate",
  },
];

const eventImages = [
  {
    image: "/events/datasphere.png",
    title: "DataSphere '26",
    description: "Second Runner-Up – National Level 24-Hour Datathon",
  },
  {
    image: "/events/pi-day.jpg",
    title: "Pi Day Event",
    description: "Technical Event Participation",
  },
  {
    image: "/events/team-presentation.jpg",
    title: "Team Presentation",
    description: "Technical presentation and teamwork",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navigation = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Achievements",
    "Gallery",
    "Contact",
  ];

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          RM<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
        </nav>

        <a className="nav-contact" href="#contact">
          Let's Connect ↗
        </a>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero section" id="home">
          <div className="hero-content">

            <div className="availability">
              <span className="status-dot"></span>
              PRE-FINAL YEAR IT STUDENT
            </div>

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Ranjitha <span>M</span>
            </h1>

            <h2>
              Aspiring <span className="gradient-text">Software Developer</span>
            </h2>

            <p className="hero-description">
              I'm a Pre-Final Year Information Technology student passionate
              about building intelligent applications, exploring AI and
              developing solutions that make a real-world impact.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Explore My Work <span>↗</span>
              </a>

              <a
                href="/resume.pdf"
                className="btn btn-secondary"
                download
              >
                Download Resume ↓
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/MRanjitha2006"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://linkedin.com/in/ranjitha-m-a9b16a334/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href="mailto:ranjithamayakrishnan184@gmail.com">
                Email ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="profile-card">
              <div className="profile-image">
                <img
                  src="/profile.png"
                  alt="Ranjitha M"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="profile-fallback">RM</span>
              </div>

              <div className="profile-caption">
                <h3>Ranjitha M</h3>
                <p>Information Technology</p>
                <span>2024 – 2028</span>
              </div>
            </div>

            <div className="floating-card floating-top">
              <span>✦</span> AI Enthusiast
            </div>

            <div className="floating-card floating-bottom">
              <span>⌘</span> Developer
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats section">
          <div className="stat-card">
            <h3>8.34<span>/10</span></h3>
            <p>Academic CGPA</p>
          </div>

          <div className="stat-card">
            <h3>4+</h3>
            <p>Achievements</p>
          </div>

          <div className="stat-card">
            <h3>2028</h3>
            <p>Expected Graduation</p>
          </div>

          <div className="stat-card">
            <h3>AI + Web</h3>
            <p>Areas of Interest</p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="section-label">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-content">
            <div className="about-text">
              <h3>Turning ideas into meaningful digital solutions.</h3>

              <p>
                I'm Ranjitha M, a Pre-Final Year B.Tech Information Technology
                student at Sri Manakula Vinayagar Engineering College,
                Puducherry.
              </p>

              <p>
                I have a strong foundation in Python, SQL and full-stack
                development. I enjoy working on AI-powered applications
                involving machine learning, computer vision and backend
                development.
              </p>

              <p>
                I believe in continuous learning, teamwork and using technology
                to solve practical problems. I'm eager to explore new
                opportunities and grow as a software developer.
              </p>

              <a href="#contact" className="text-link">
                Let's work together ↗
              </a>
            </div>

            <div className="education-card">
              <div className="education-icon">🎓</div>
              <p className="section-label">MY EDUCATION</p>
              <h3>B.Tech – Information Technology</h3>
              <h4>Sri Manakula Vinayagar Engineering College</h4>
              <p>Puducherry, India</p>

              <div className="education-details">
                <span>2024 – 2028</span>
                <span>CGPA: 8.34/10</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="section-label">WHAT I WORK WITH</p>
            <h2>Technical <span>Skills</span></h2>
            <p>Technologies and tools I use to bring ideas to life.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill.title}>
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{skill.title}</h3>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="section-label">WHAT I'VE BUILT</p>
            <h2>Featured <span>Projects</span></h2>
            <p>Some of my academic and technical project experiences.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <p className="project-period">{project.period}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <ul className="project-features">
                  {project.features.map((feature) => (
                    <li key={feature}>✦ {feature}</li>
                  ))}
                </ul>

                <div className="skill-tags project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="section achievements-section" id="achievements">
          <div className="section-heading">
            <p className="section-label">MILESTONES & RECOGNITION</p>
            <h2>Achievements & <span>Certifications</span></h2>
          </div>

          <div className="achievement-grid">
            {achievements.map((achievement) => (
              <div className="achievement-card" key={achievement.title}>
                <span className="achievement-icon">{achievement.icon}</span>
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
              </div>
            ))}
          </div>

          <div className="certification-box">
            <h3>Professional Certifications</h3>

            <div className="certification-list">
              {certifications.map((certificate) => (
                <div className="certificate-item" key={certificate}>
                  <span>✓</span>
                  {certificate}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATES AND EVENTS GALLERY */}
        <section className="section proof-section" id="gallery">
          <div className="section-heading">
            <p className="section-label">MY JOURNEY & EXPERIENCES</p>
            <h2>Certificates & <span>Event Gallery</span></h2>

            <p>
              A collection of my certifications, achievements,
              competitions and memorable experiences.
            </p>
          </div>

          {/* CERTIFICATES */}
          <div className="gallery-subheading">
            <h3>My Certifications</h3>
            <p>Learning achievements and certificates from my journey.</p>
          </div>

          <div className="proof-grid">
            {certificateImages.map((certificate) => (
              <div className="proof-card" key={certificate.image}>
                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${certificate.title}`}
                >
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    loading="lazy"
                  />
                </a>

                <div className="proof-info">
                  <h3>{certificate.title}</h3>
                  <p>{certificate.description}</p>

                  <a
                    href={certificate.image}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    View Certificate ↗
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* EVENTS */}
          <div className="gallery-subheading event-heading">
            <h3>Events & Hackathons</h3>
            <p>
              Memories of teamwork, technical events and competitions.
            </p>
          </div>

          <div className="proof-grid">
            {eventImages.map((event) => (
              <div className="proof-card" key={event.image}>
                <a
                  href={event.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${event.title}`}
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                  />
                </a>

                <div className="proof-info">
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>

                  <a
                    href={event.image}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    View Photo ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="contact-card">
            <p className="section-label">GET IN TOUCH</p>

            <h2>
              Let's Build Something <span>Amazing.</span>
            </h2>

            <p>
              Interested in collaborating, discussing opportunities or
              connecting? I'd love to hear from you!
            </p>

            <a
              href="mailto:ranjithamayakrishnan184@gmail.com"
              className="btn btn-primary"
            >
              Say Hello <span>↗</span>
            </a>

            <div className="contact-details">
              <a href="mailto:ranjithamayakrishnan184@gmail.com">
                ranjithamayakrishnan184@gmail.com
              </a>

              <a
                href="https://linkedin.com/in/ranjitha-m-a9b16a334/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn Profile ↗
              </a>

              <a
                href="https://github.com/MRanjitha2006"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Profile ↗
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          RM<span>.</span>
        </a>

        <p>Designed & Built by Ranjitha M © 2026</p>

        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  );
}

export default App;

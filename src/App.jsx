import { useState } from "react";
import "./style.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Testing", href: "#testing" },
  { label: "Contact", href: "#contact" },
];

const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "TypeScript", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "MongoDB Atlas", "Mongoose", "MySQL", "SQL"],
  },
  {
    title: "Manual & API Testing",
    skills: [
      "Manual Testing",
      "SDLC & STLC",
      "Test Scenarios",
      "Test Case Design",
      "Functional Testing",
      "Smoke Testing",
      "Regression Testing",
      "Bug Reporting",
      "Postman API Testing",
    ],
  },
  {
    title: "Tools & Other Skills",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Vite", "Core Java (Basics)", "Python (Basics)"],
  },
];

const projects = [
  {
    number: "01",
    category: "MERN Stack · Full Stack",
    title: "PublicEye",
    description:
      "A civic issue reporting platform where citizens can submit and track complaints, with separate access for Citizens, Officers, and Admins.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    href: "https://github.com/Aryanp-789/Civicreslove",
    linkLabel: "View source code",
  },
  {
    number: "02",
    category: "AI · Software Testing",
    title: "AI Test Case Generator",
    description:
      "An AI-assisted application that accepts software requirements and uses a backend API with Gemini integration to generate structured test cases.",
    stack: ["React", "JavaScript", "Express", "Gemini API"],
    href: "https://github.com/Aryanp-789/ai-test-generator",
    linkLabel: "View source code",
  },
  {
    number: "03",
    category: "JavaScript · Web Application",
    title: "SIP Calculator",
    description:
      "A browser-based calculator for estimating investment returns from monthly contributions, an expected return rate, and investment duration.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/Aryanp-789/SIP-Calculator",
    linkLabel: "View source code",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner page-container">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Aryan Patil home">
            <span className="brand-mark">A</span>
            <span>Aryan Patil<span className="brand-period">.</span></span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
            <span className={menuOpen ? "menu-symbol menu-symbol-open" : "menu-symbol"} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>

          <nav
            id="primary-navigation"
            className={menuOpen ? "nav-links nav-links-open" : "nav-links"}
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section page-container" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Full Stack Developer · Manual Testing</p>
            <p className="hero-intro">Hello, I'm</p>
            <h1>Aryan <span>Patil</span></h1>
            <h2>Building web experiences. Checking software quality.</h2>
            <p className="hero-description">
              Computer Science graduate focused on the MERN stack, responsive web development,
              and practical software testing. I enjoy building useful applications and checking
              that they work as expected.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore projects <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href="mailto:aryanpatil2004@gmail.com">Contact me</a>
            </div>
            <div className="hero-meta">
              <span>Pune, India</span>
              <span className="meta-divider" aria-hidden="true">/</span>
              <span>Open to opportunities</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Development and testing focus">
            <div className="code-card">
              <div className="code-card-top">
                <span className="window-dots"><i /><i /><i /></span>
                <span>developer-profile.js</span>
              </div>
              <div className="code-lines" aria-hidden="true">
                <p><span className="code-muted">const</span> <span className="code-blue">developer</span> = {'{'}</p>
                <p className="code-indent"><span className="code-purple">focus</span>: <span className="code-green">"Full Stack"</span>,</p>
                <p className="code-indent"><span className="code-purple">stack</span>: <span className="code-green">"MERN"</span>,</p>
                <p className="code-indent"><span className="code-purple">quality</span>: <span className="code-green">"Manual Testing"</span>,</p>
                <p className="code-indent"><span className="code-purple">mindset</span>: <span className="code-green">"Keep learning"</span></p>
                <p>{'}'};</p>
              </div>
              <div className="code-card-bottom">
                <span className="status-dot" /> Building · Testing · Improving
              </div>
            </div>
            <div className="floating-tag floating-tag-top">React.js</div>
            <div className="floating-tag floating-tag-bottom">Postman · SQL</div>
          </div>
        </section>

        <section className="section-block about-section" id="about">
          <div className="page-container">
            <div className="section-heading">
              <p className="section-kicker">A little about me</p>
              <h2>Development with a <span>quality mindset.</span></h2>
            </div>
            <div className="about-grid">
              <div className="about-copy">
                <p>
                  I'm a Computer Science graduate interested in creating reliable, user-friendly
                  web applications. My development focus is JavaScript and the MERN stack:
                  React on the frontend, Node.js and Express on the backend, and MongoDB for data.
                </p>
                <p>
                  I also work on manual testing fundamentals such as preparing test scenarios,
                  writing test cases, checking positive and negative flows, reporting defects,
                  and validating APIs with Postman.
                </p>
                <a className="text-link" href="https://github.com/Aryanp-789" target="_blank" rel="noopener noreferrer">
                  Visit my GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="about-details">
                <div className="detail-item">
                  <span className="detail-label">Education</span>
                  <strong>B.Tech · Computer Science</strong>
                  <span>Vishwakarma University, Pune</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Experience</span>
                  <strong>Web Developer Intern</strong>
                  <span>Linkcode Technologies Pvt. Ltd.</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Career focus</span>
                  <strong>Full Stack Development & Software Testing</strong>
                  <span>MERN · Manual Testing · API Testing</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block skills-section" id="skills">
          <div className="page-container">
            <div className="section-heading">
              <p className="section-kicker">What I work with</p>
              <h2>Technical <span>skills.</span></h2>
              <p className="section-description">
                Tools and technologies I have studied and used in projects or hands-on practice.
              </p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-index">0{index + 1}</div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block projects-section" id="projects">
          <div className="page-container">
            <div className="section-heading section-heading-row">
              <div>
                <p className="section-kicker">Selected work</p>
                <h2>Projects that show <span>how I build.</span></h2>
              </div>
              <a className="text-link" href="https://github.com/Aryanp-789" target="_blank" rel="noopener noreferrer">
                All repositories <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-card-top">
                    <span className="project-number">{project.number}</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
                    {project.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block testing-section" id="testing">
          <div className="page-container testing-panel">
            <div>
              <p className="section-kicker">Software quality</p>
              <h2>Build it. <span>Test it.</span> Improve it.</h2>
              <p className="testing-copy">
                My manual testing practice focuses on understanding requirements, identifying
                test scenarios, checking expected results, and reporting issues clearly.
              </p>
            </div>
            <div className="testing-list">
              <div><span>01</span> Test scenarios and test cases</div>
              <div><span>02</span> Positive and negative testing</div>
              <div><span>03</span> Functional, smoke and regression testing</div>
              <div><span>04</span> Bug reporting and defect retesting</div>
              <div><span>05</span> REST API checks using Postman</div>
              <div><span>06</span> SQL queries for data validation</div>
            </div>
          </div>
        </section>

        <section className="section-block contact-section" id="contact">
          <div className="page-container contact-panel">
            <div>
              <p className="section-kicker">Have an opportunity?</p>
              <h2>Let's work <span>together.</span></h2>
              <p>I'm interested in entry-level opportunities in full-stack development and software testing.</p>
            </div>
            <a className="button button-primary" href="mailto:aryanpatil2004@gmail.com">
              aryanpatil2004@gmail.com <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-container footer-inner">
          <span>© 2026 Aryan Patil</span>
          <span>Built with React & Vite</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;

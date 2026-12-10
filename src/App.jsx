import "./style.css";

function App() {
  return (
    <>
      {/* HEADER */}
      <header className="header">
        <a href="#home" className="logo">Portfolio</a>

        <nav className="navbar">
          <a href="#home" style={{ "--i": 1 }} className="active">Home</a>
          <a href="#about" style={{ "--i": 2 }}>About</a>
          <a href="#services" style={{ "--i": 3 }}>Skills</a>
          <a href="#sub-title" style={{ "--i": 4 }}>Portfolio</a>
          <a href="#contact" style={{ "--i": 5 }}>Contact</a>
        </nav>
      </header>

      {/* HOME */}
      <section className="home" id="home">
        <div className="home-content">
          <h3>Hello, It's Me</h3>
          <h1>Aryan Patil</h1>
          <h3>And I'm a <span className="text">Full Stack Developer</span></h3>

          <p>
            I am a Computer Science graduate focused on building responsive web applications with the MERN stack. I also practice Manual Testing, API Testing, test-case design, and software quality checks.
          </p>

          <div className="home-sci">
            <a href="mailto:aryanpatil2004@gmail.com" style={{ "--i": 7 }} aria-label="Email Aryan">
              <i className="bx bx-envelope"></i>
            </a>

            <a href="https://github.com/Aryanp-789" style={{ "--i": 8 }} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><i className="bx bxl-github"></i></a>
          </div>

          <a href="#about" className="btn-box">More About Me</a>
        </div>
        <span className="home-imgHover"></span>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-img">
          <img src="./about.png" alt="" />
        </div>

        <div className="about-text">
          <h2>About<span> Me</span></h2>
          <h4>Full Stack Developer !</h4>
          <p>
            I build responsive web applications using React, JavaScript, Node.js, Express, and MongoDB. My projects include PublicEye, a civic issue reporting platform, and an AI-assisted test case generator. I also work on manual testing scenarios, bug reporting, API testing with Postman, and SQL validation.
          </p>
          <a href="#about" className="btn-box">More About Me</a>
        </div>
      </section>

      {/* SERVICES */}
      <section>
        <div className="services" id="services">
          <div className="container">
            <h1 className="sub-title">Technical <span>Skills</span></h1>

            <div className="services-list">
              <div>
                <i className="bx bx-code" style={{ color: "#00eeff" }}></i>
                <h2>Frontend </h2>
                <p>Skilled in building responsive and user-friendly web interfaces using modern frontend technologies. Experienced in creating clean UI designs and interactive components.
                      </p>
                <a href="#skills" className="read">Learn More</a>
              </div>

              <div>
                <i className="bx bx-crop" style={{ color: "#00eeff" }}></i>
                <h2>Backend & Database</h2>
                <p>Backend & Database Developer

                      Hands-on experience in backend development with secure authentication, CRUD operations, and database management for real-world applications.
                </p>
                <a href="#skills" className="read">Learn More</a>
              </div>

              <div>
                <i className="fa-brands fa-apple" style={{ color: "#00eeff" }}></i>
                <h2>Manual & API Testing</h2>
                <p>Practice in writing test scenarios and test cases, checking positive and negative flows, reporting defects, and validating REST APIs with Postman.</p>
                <a href="#skills" className="read">Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT & TESTING SKILLS */}
      <section id="skills" className="skills-summary">
        <div className="container1">
          <h1 className="heading1">Development &amp; Testing Skills</h1>
          <div className="skills-grid">
            <div className="skills-group">
              <h2>Frontend Development</h2>
              <p>HTML, CSS, JavaScript, React.js, Tailwind CSS, Bootstrap</p>
            </div>
            <div className="skills-group">
              <h2>Backend &amp; Database</h2>
              <p>Node.js, Express.js, REST APIs, MongoDB, MySQL, SQL</p>
            </div>
            <div className="skills-group">
              <h2>Manual &amp; API Testing</h2>
              <p>Test scenarios, test cases, functional testing, regression testing, smoke testing, defect reporting, Postman API testing</p>
            </div>
            <div className="skills-group">
              <h2>Tools &amp; Workflow</h2>
              <p>Git, GitHub, Postman, VS Code, Vite</p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section>
        <div className="Portfolio">
          <div className="main-text">
            <h2>Latest <span>Projects</span></h2>

            <div className="portfolio-content">
              {[
                {
                  img: "coding.png",
                  title: "PublicEye — Civic Issue Reporting",
                  desc: "A MERN-stack application for submitting and tracking civic complaints, with JWT authentication and separate Citizen, Officer, and Admin roles.",
                  link: "https://github.com/Aryanp-789/Civicreslove"
                },
                {
                  img: "coding2.avif",
                  title: "AI Test Case Generator",
                  desc: "An AI-assisted testing project that accepts software requirements and uses a backend API with Gemini integration to generate structured test cases.",
                  link: "https://github.com/Aryanp-789/ai-test-generator"
                },
                {
                  img: "coding3.jpg",
                  title: "SIP Calculator",
                  desc: "A JavaScript-based calculator that estimates investment returns using monthly contribution, expected rate of return, and investment duration.",
                  link: "/SIP Calculator/index.html"
                }
              ].map((item, i) => (
                <div className="row" key={i}>
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    <img src={`/${item.img}`} alt={item.title} />
                  </a>

                  <div className="layer">
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="contact-text">
          <h2>Contact <span>Me</span></h2>
          <h4>Let's work Together</h4>
          <p>Interested in full-stack development opportunities and software testing roles. Feel free to connect with me.</p>

          <div className="contact-list">
            <li><i className="fa-solid fa-paper-plane"></i> <a href="mailto:aryanpatil2004@gmail.com">aryanpatil2004@gmail.com</a></li>
            
          </div>

          <div className="contact-icons">
            <a href="https://github.com/Aryanp-789" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-github"></i></a>
          </div>
        </div>

        <div className="contact-form">
          <a href="mailto:aryanpatil2004@gmail.com" className="btn-box">Send Me an Email</a>
        </div>
      </section>

      {/* FOOTER */}
      <div className="last-text">
        <p>Developed by Aryan Patil © 2026</p>
      </div>

      <a href="#home" className="top">
        <i className="fa-solid fa-angle-up"></i>
      </a>
    </>
  );
}

export default App;
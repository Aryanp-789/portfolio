import { useEffect } from "react";
import Typed from "typed.js";
import "./style.css";

function App() {
  useEffect(() => {
    const typed = new Typed(".text", {
      strings: ["Full Stack Developer", "Web Developer"],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1000,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <a href="#" className="logo">Portfolio</a>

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
          <h3>And I'm a <span className="text"></span></h3>

          <p>
            I am a Full Stack Developer focused on building responsive web applications with JavaScript and the MERN stack. I also have an interest in Manual Testing, API Testing, test-case design, and software quality.
          </p>

          <div className="home-sci">
            <a href="#" style={{ "--i": 7 }} target="_blank" rel="noopener noreferrer">
              <i className="bx bxl-whatsapp"></i>
            </a>

            <a href="https://www.linkedin.com/" style={{ "--i": 8 }} target="_blank" rel="noopener noreferrer"><i className="bx bxl-linkedin"></i></a>
          </div>

          <a href="#" className="btn-box">More About Me</a>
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
            I build responsive and user-focused web apps using JavaScript, React, HTML, CSS, and Java.
                My projects include weather apps, library systems, unit converters, and business websites.
                I hold industry-recognized certifications from IBM, Microsoft, and Coursera in full-stack and mobile
                development.
                A fast learner and problem-solver, I love creating smooth digital experiences and meaningful technology
                solutions.
          </p>
          <a href="#" className="btn-box">More About Me</a>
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
                <a href="#" className="read">Learn More</a>
              </div>

              <div>
                <i className="bx bx-crop" style={{ color: "#00eeff" }}></i>
                <h2>Backend & Database</h2>
                <p>Backend & Database Developer

                      Hands-on experience in backend development with secure authentication, CRUD operations, and database management for real-world applications.
                </p>
                <a href="#" className="read">Learn More</a>
              </div>

              <div>
                <i className="fa-brands fa-apple" style={{ color: "#00eeff" }}></i>
                <h2>UI/UX & Tools</h2>
                <p>Focused on creating visually appealing and efficient user experiences using design tools and version control systems.</p>
                <a href="#" className="read">Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS TITLE */}
      <h1 className="sub-title" id="sub-title">My <span>Skills</span></h1>

      {/* SKILLS */}
      <section>
        <div className="container1" id="skills">
          <h1 className="heading1">Technical Skills</h1>

          <div className="Technical-bars">

            <div className="bar">
              <i className="fa-brands fa-html5" style={{ color: "#c95d3e" }}></i>
              <div className="info">
                <span>HTML</span>
              </div>
              <div className="progress-line html">
                <span></span>
              </div>
            </div>

            <div className="bar">
              <i className="fa-brands fa-css3-alt" style={{ color: "#147bbc" }}></i>
              <div className="info">
                <span>CSS</span>
              </div>
              <div className="progress-line css">
                <span></span>
              </div>
            </div>

            <div className="bar">
              <i className="fa-brands fa-js" style={{ color: "#b0bc1e" }}></i>
              <div className="info">
                <span>Javascript</span>
              </div>
              <div className="progress-line javascript">
                <span></span>
              </div>
            </div>

            <div className="bar">
              <i className="fa-brands fa-python" style={{ color: "#c32ec9" }}></i>
              <div className="info">
                <span>Python</span>
              </div>
              <div className="progress-line python">
                <span></span>
              </div>
            </div>

            <div className="bar">
              <i className="fa-brands fa-react" style={{ color: "#69bcbc" }}></i>
              <div className="info">
                <span>React</span>
              </div>
              <div className="progress-line react">
                <span></span>
              </div>
            </div>

          </div>
        </div>

        <div className="container1">
          <h1 className="heading1">Professional Skills</h1>

          <div className="radial-bars">

            <div className="radial-bar">
              <svg viewBox="0 0 200 200">
                <circle className="progress-bar" cx="100" cy="100" r="80"></circle>
                <circle className="path path-1" cx="100" cy="100" r="80"></circle>
              </svg>
              <div className="percentage">90%</div>
              <div className="text">Creativity</div>
            </div>

            <div className="radial-bar">
              <svg viewBox="0 0 200 200">
                <circle className="progress-bar" cx="100" cy="100" r="80"></circle>
                <circle className="path path-2" cx="100" cy="100" r="80"></circle>
              </svg>
              <div className="percentage">65%</div>
              <div className="text">Communication</div>
            </div>

            <div className="radial-bar">
              <svg viewBox="0 0 200 200">
                <circle className="progress-bar" cx="100" cy="100" r="80"></circle>
                <circle className="path path-3" cx="100" cy="100" r="80"></circle>
              </svg>
              <div className="percentage">75%</div>
              <div className="text">Problem Solving</div>
            </div>

            <div className="radial-bar">
              <svg viewBox="0 0 200 200">
                <circle className="progress-bar" cx="100" cy="100" r="80"></circle>
                <circle className="path path-4" cx="100" cy="100" r="80"></circle>
              </svg>
              <div className="percentage">85%</div>
              <div className="text">Teamwork</div>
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
                  title: "🎬 Netflix Clone",
                  desc: "A responsive Netflix homepage clone built using HTML, CSS, and JavaScript, featuring a modern UI layout, movie sections, and smooth hover effects inspired by the original platform.",
                  link: "/CSS/Netflix1.html"
                },
                {
                  img: "coding2.avif",
                  title: "📈 SIP Calculator",
                  desc: "A Systematic Investment Plan (SIP) calculator that helps users estimate returns based on monthly investment, interest rate, and time period using JavaScript logic and interactive UI.",
                  link: "/SIP Calculator/index.html"
                },
                {
                  img: "coding3.jpg",
                  title: "🍦 Ice Cream Parlor Website",
                  desc: "A visually appealing and responsive ice cream parlor website showcasing flavors, menu items, and brand design with smooth animations and user-friendly layout.",
                  link: "/Ice-Cream Website/index.html"
                }
              ].map((item, i) => (
                <div className="row" key={i}>
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    <img src={`/${item.img}`} alt="" />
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
            <li><i className="fa-solid fa-paper-plane"></i> aryanpatil2004@gmail.com</li>
            <li><i className="bx bx-phone"></i> +91 9021728292</li>
          </div>

          <div className="contact-icons">
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin"></i></a>
          </div>
        </div>

        <div className="contact-form">
          <form>
            <input type="text" placeholder="Enter Your Name" required />
            <input type="email" placeholder="Enter Your Email" required />
            <input type="text" placeholder="Enter Your Subject" />
            <textarea cols="40" rows="10" placeholder="Enter Your Message" required></textarea>
            <input type="submit" value="submit" className="send" />
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <div className="last-text">
        <p>Developed with love by Aryan Patil @ 2025</p>
      </div>

      <a href="#" className="top">
        <i className="fa-solid fa-angle-up"></i>
      </a>
    </>
  );
}

export default App;
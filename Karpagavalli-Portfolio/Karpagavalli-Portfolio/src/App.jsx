
import "./App.css";

function App() {
  const skills = {
    "Programming Languages": ["Python", "Java", "JavaScript"],
    "Frontend Development": ["HTML", "CSS", "React.js"],
    "Backend Development": ["Node.js", "Express.js"],
    "AI & Machine Learning": [
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
    ],
    "Tools & Database": ["MongoDB", "Git", "GitHub", "VS Code", "Postman"],
  };

  const projects = [
    {
      number: "01",
      title: "Income & Expense Tracker",
      description:
        "A web application to manage income and expenses, track transactions and monitor financial activities.",
      tech: "React.js | JavaScript | CSS",
      link: "https://income-expense-tracker-ik7c.onrender.com/",
    },
    {
      number: "02",
      title: "React E-Commerce",
      description:
        "An e-commerce website with product browsing and a user-friendly shopping experience.",
      tech: "React.js | JavaScript | CSS",
      link: "https://milestone-2-ecommerce.onrender.com/",
    },
    {
      number: "03",
      title: "CleanCity",
      description:
        "A smart waste management system that allows citizens to report garbage issues and administrators to manage collection status.",
      tech: "MongoDB | Express.js | React.js | Node.js",
      link: "https://cleancity-web-karpagavalli.vercel.app/",
    },
  ];

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">K.</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact" className="contact-nav">Contact Me ↗</a>
        </div>
      </nav>

      <main>
        <section id="home" className="hero section">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Karpagavalli G.</h1>
            <h2>Aspiring AI/ML Engineer</h2>

            <p className="hero-description">
              Third-year Artificial Intelligence and Machine Learning
              engineering student passionate about building innovative
              solutions using technology.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work ↗
              </a>
              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/karpagavallig" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/karpagavalli-g-274866354" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-circle">
              <img
                src="/profile.webp"
                alt="Karpagavalli G."
                className="profile-image"
              />
            </div>
            <div className="image-caption">
              <span className="status-dot"></span>
              Open to learning and opportunities
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About Me</h2>
          </div>

          <div className="about-card">
            <p>
              I am a passionate third-year AI & ML engineering student
              interested in Artificial Intelligence, Machine Learning and
              Full Stack Development. I enjoy building innovative projects
              and solving real-world problems using technology.
            </p>
            <p>
              I continuously improve my technical skills by learning new
              technologies and developing practical projects.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>Technical Skills</h2>
          </div>

          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div className="skill-card" key={category}>
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <p className="eyebrow">MY RECENT WORK</p>
            <h2>Featured Projects</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-number">{project.number}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">{project.tech}</div>
                <a href={project.link} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
                <a
                  href="https://github.com/karpagavallig"
                  target="_blank"
                  rel="noreferrer"
                  className="github-link"
                >
                  GitHub ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-heading">
            <p className="eyebrow">MY JOURNEY</p>
            <h2>Internship Experience</h2>
          </div>

          <div className="experience-grid">
            <div className="experience-card">
              <span className="experience-label">ONLINE · 1 MONTH</span>
              <h3>LTI</h3>
              <h4>Full Stack Development</h4>
              <p>
                Completed online internship training focused on Full Stack
                Development.
              </p>
            </div>

            <div className="experience-card">
              <span className="experience-label">OFFLINE · 1 MONTH</span>
              <h3>Slogix</h3>
              <h4>Python Development</h4>
              <p>
                Completed offline internship training focused on Python
                programming.
              </p>
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-heading">
            <p className="eyebrow">MY ACADEMIC BACKGROUND</p>
            <h2>Education</h2>
          </div>

          <div className="education-card">
            <span className="experience-label">2024 – 2028</span>
            <h3>Prathyusha Engineering College</h3>
            <h4>
              B.E. Computer Science and Engineering
              <br />
              (Artificial Intelligence and Machine Learning)
            </h4>
            <p className="cgpa">CGPA: 8.75</p>
          </div>

          <div className="education-grid">
            <div className="education-card">
              <h3>Higher Secondary</h3>
              <p>Velammal Matriculation Higher Secondary School</p>
              <strong>80%</strong>
            </div>
            <div className="education-card">
              <h3>SSLC</h3>
              <p>Velammal Matriculation Higher Secondary School</p>
              <strong>90%</strong>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">ACHIEVEMENTS</p>
            <h2>Certifications</h2>
          </div>

          <div className="certification-grid">
            <div className="certification-card">
              <span>✦</span>
              <h3>Robotics and Automation</h3>
            </div>
            <div className="certification-card">
              <span>✦</span>
              <h3>Generative AI</h3>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-heading">
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>Contact Me</h2>
          </div>

          <p>
            Have an opportunity or want to discuss a project? Feel free to
            connect with me.
          </p>

          <a
            href="mailto:valligiri1606@gmail.com"
            className="primary-btn"
          >
            Send Me an Email ↗
          </a>

          <div className="contact-details">
            <p>Email: valligiri1606@gmail.com</p>
            <p>
              LinkedIn:{" "}
              <a href="https://www.linkedin.com/in/karpagavalli-g-274866354" target="_blank" rel="noreferrer">
                Connect with me
              </a>
            </p>
            <p>
              GitHub:{" "}
              <a href="https://github.com/karpagavallig" target="_blank" rel="noreferrer">
                View my GitHub
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Karpagavalli G. All Rights Reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;

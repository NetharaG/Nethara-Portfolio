
import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2 className="logo">N.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <p className="greeting">HELLO, I'M</p>
        <h1>Nethara G</h1>
        <h2>Computer Science Engineering Student</h2>

        <p className="intro">
          Passionate about Software Development, Artificial Intelligence
          and building innovative solutions to real-world problems.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </section>

      <section id="about" className="section">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About Me</h2>

        <p>
          I am a third-year Computer Science Engineering student
          interested in software development, AI and emerging technologies.
          I enjoy developing practical projects, learning new technologies
          and solving real-world challenges through programming.
        </p>
      </section>

      <section id="skills" className="section">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>Technical Skills</h2>

        <div className="skills-grid">
          {[
            'Python', 'Java', 'JavaScript', 'React',
            'HTML', 'CSS', 'MongoDB', 'SQL',
            'AI / ML', 'Git', 'GitHub'
          ].map(skill => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <p className="section-label">MY RECENT WORK</p>
        <h2>Featured Projects</h2>

        <p className="project-intro">
          Here are some of the projects I have developed
          to solve practical problems using technology.
        </p>

        <div className="project-grid">

          {/* Project 1 */}
          <div className="project-card">
            <span>AI / INTERNSHIP PROJECT</span>
            <h3>LLM Response Quality Evaluation System</h3>

            <p>
              Developed an automated batch evaluation system
              to assess AI-generated responses across accuracy,
              relevance, hallucination and completeness.
            </p>

            <p>
              Generates evaluation reports, quality dashboards,
              verdict distributions and actionable recommendations.
            </p>

            <div className="tech-stack">
              LLMs · AI Evaluation · Analytics
            </div>

            <a
              href="https://github.com/NetharaG/LLM-Evaluation-System"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub →
            </a>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <span>WEB DEVELOPMENT</span>
            <h3>CampusFix</h3>

            <p>
              Developed a web-based campus complaint management
              system to digitize maintenance issue reporting
              and tracking.
            </p>

            <p>
              Includes complaint registration, priority-based
              tracking, admin dashboard, status history,
              search and filtering.
            </p>

            <div className="tech-stack">
              HTML · CSS · JavaScript · PHP · MySQL
            </div>

            <a
              href="https://github.com/NetharaG/CampusFix"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub →
            </a>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <span>ANDROID DEVELOPMENT</span>
            <h3>FoodResQ</h3>

            <p>
              Developed an Android-based food donation platform
              connecting donors with receivers and volunteers
              to reduce food wastage.
            </p>

            <p>
              Features role-based authentication, food listings,
              donation requests, request approvals and
              collection tracking.
            </p>

            <div className="tech-stack">
              Java · XML · Firebase · Firestore
            </div>

            <a
              href="https://github.com/NetharaG/FoodResQ"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub →
            </a>
          </div>

        </div>
      </section>

      <section id="experience" className="section">
        <p className="section-label">PROFESSIONAL EXPERIENCE</p>
        <h2>Internship Experience</h2>

        <div className="experience-card">
          <h3>Infosys</h3>
          <p>AI / LLM Project</p>

          <h4>LLM Response Quality Evaluation System</h4>

          <p>
            Worked on an automated evaluation solution
            designed to assess the quality of LLM-generated
            responses using multiple evaluation dimensions.
          </p>

          <p>
            The system evaluates accuracy, relevance,
            hallucination and completeness, and generates
            analytical reports with improvement recommendations.
          </p>
        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="section-label">LET'S CONNECT</p>
        <h2>Get In Touch</h2>

        <p>
          I'm always interested in learning and exploring opportunities.
        </p>

        <div className="social-links">
          <a
            href="https://github.com/NetharaG"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/nethara-gengesh-25b479327"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        © 2026 Nethara G. All rights reserved.
      </footer>
    </div>
  )
}

export default App


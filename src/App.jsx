
import { motion } from "framer-motion";
import { useState } from "react";
import "./App.css";

const ArrowUpRight = () => <span>↗</span>;
const Linkedin = () => <span>in</span>;
const Mail = () => <span>✉</span>;
const Code2 = () => <span>⌘</span>;
const Palette = () => <span>🎨</span>;
const Monitor = () => <span>▣</span>;
const Sparkles = () => <span>✧</span>;
const Menu = () => <span>☰</span>;
const X = () => <span>×</span>;

const skills = [
  "HTML", "CSS", "JavaScript", "React", "Python",
  "Java", "SQL", "MySQL", "jQuery", "AEM",
  "Git & GitHub", "AWS", "Canva", "REST APIs",
];

const projects = [
  {
    number: "01",
    name: "Aegis-AI",
    type: "AI / Cybersecurity",
    description:
      "An AI-driven malware detection system designed to identify malicious Windows executable files through multimodal analysis and real-time threat detection.",
    tags: ["Python", "React", "Machine Learning", "ONNX"],
  },
  {
    number: "02",
    name: "Multiple Heart Disease Prediction",
    type: "Machine Learning",
    description:
      "A machine learning-based project that explores health-related data to predict multiple heart disease risks and support data-driven assessment.",
    tags: ["Python", "Machine Learning", "Data Analysis"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Contact",
  ];

  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="brand" href="#home">
          Likhitha<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}

          <a className="nav-contact" href="#contact">
            Let's Talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HOME SECTION */}
        <section className="hero section" id="home">
          <div className="hero-decoration decoration-one">✳</div>
          <div className="hero-decoration decoration-two">✿</div>

<span className="hero-sticker sticker-bow" aria-hidden="true">🎀</span>
<span className="hero-sticker sticker-heart" aria-hidden="true">♡</span>
<span className="hero-sticker sticker-flower" aria-hidden="true">🌷</span>

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="eyebrow">
              <Sparkles size={15} /> A little creativity, a lot of innovation
            </div>

            <p className="hello">HELLO, I'M</p>

            <h1>
              Likhitha <span>Y.</span>
            </h1>

            <h2>Developer & Digital Creator</h2>

            <p className="hero-description">
              I turn ideas into meaningful digital experiences through
              creative design, thoughtful development and innovative
              technology.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={17} />
              </a>

              <a href="#contact" className="secondary-button">
                Get in Touch
              </a>
            </div>

            <div className="hero-tags">
              <span>Websites</span>
              <span>Applications</span>
              <span>Software Systems</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="art-circle circle-large"></div>
            <div className="art-circle circle-small"></div>

            <div className="art-card">
              <span className="art-star">✳</span>
              <Code2 size={55} strokeWidth={1.2} />

              <h3>Ideas into</h3>
              <h3 className="art-highlight">Experiences.</h3>

              <span className="art-caption">
                CREATIVE • CURIOUS • CONSTANTLY LEARNING
              </span>
            </div>

            <span className="floating-flower">✿</span>
            <span className="floating-sparkle">✧</span>
          </motion.div>
        </section>

        {/* ABOUT SECTION */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <span>01 — GET TO KNOW ME</span>
            <h2>
              A little about <em>me.</em>
            </h2>
          </div>

          {/* ABOUT GRID: ONLY PHOTO AND INTRO */}
          <div className="about-grid">
            <div className="about-photo">
              <svg
                viewBox="0 0 340 360"
                className="flower-frame"
                role="img"
                aria-label="Profile photo"
              >
                <defs>
                  <clipPath id="flowerClip">
                    <path
                      d="
                        M170 8
                        C190 8 198 24 216 25
                        C234 26 245 12 260 22
                        C275 32 271 52 286 63
                        C301 74 320 74 326 91
                        C332 108 317 123 323 140
                        C329 157 346 168 338 185
                        C330 202 310 205 308 224
                        C306 243 319 258 306 272
                        C293 286 273 279 259 292
                        C245 305 247 326 229 332
                        C211 338 197 322 179 328
                        C161 334 151 352 133 346
                        C115 340 112 319 95 312
                        C78 305 59 315 47 300
                        C35 285 47 266 35 251
                        C23 236 3 231 5 212
                        C7 193 26 184 23 165
                        C20 146 4 133 12 116
                        C20 99 41 99 49 82
                        C57 65 49 46 65 35
                        C81 24 98 37 115 28
                        C132 19 143 4 160 8 Z
                      "
                    />
                  </clipPath>
                </defs>

                <image
                  href="/profile-photo.webp"
                  x="0"
                  y="0"
                  width="340"
                  height="360"
                  preserveAspectRatio="xMidYMid meet"
                  clipPath="url(#flowerClip)"
                />
              </svg>
            </div>

            <div className="about-intro">
              <p className="large-text">
                Curious mind. Creative heart. Always building something
                meaningful.
              </p>

              <p>
                I'm an MCA graduate with an interest in web development,
                digital experiences and intelligent software solutions.
                I enjoy bringing ideas to life by combining technology,
                creativity and problem-solving.
              </p>

              <p>
                From designing user-friendly websites to exploring
                AI-powered applications, I love learning new things and
                creating work that makes a difference.
              </p>
            </div>
          </div>

          {/* MY APPROACH: OUTSIDE ABOUT GRID */}
          <div className="about-note">
            <Sparkles size={25} />

            <h3>My approach</h3>

            <p>
              Stay curious, keep learning, pay attention to the details
              and turn every challenge into an opportunity to create.
            </p>

            <span>Ideas into Experiences. ♡</span>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span>02 — WHAT I WORK WITH</span>
            <h2>
              My creative <em>toolkit.</em>
            </h2>
          </div>

          <div className="skill-cards">
            <div className="skill-card">
              <Monitor size={27} />
              <h3>Web Development</h3>
              <p>
                Building responsive and user-friendly web experiences.
              </p>
            </div>

            <div className="skill-card">
              <Code2 size={27} />
              <h3>Programming & Data</h3>
              <p>
                Working with programming languages, databases and APIs.
              </p>
            </div>

            <div className="skill-card">
              <Palette size={27} />
              <h3>Design & Digital Tools</h3>
              <p>
                Creating and managing engaging digital content.
              </p>
            </div>
          </div>

          <div className="skill-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span>03 — THINGS I'VE CREATED</span>
            <h2>
              Selected <em>projects.</em>
            </h2>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.25 }}
              >
                <div className="project-top">
                  <span>{project.number}</span>
                  <ArrowUpRight size={22} />
                </div>

                <span className="project-type">{project.type}</span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section experience-section" id="experience">
          <div className="section-heading">
            <span>04 — MY JOURNEY</span>
            <h2>
              Learning through <em>experience.</em>
            </h2>
          </div>

          <div className="timeline-card">
            <span className="timeline-date">
              MARCH 2026 — AUGUST 2026
            </span>

            <h3>Java Full Stack Developer Intern</h3>
            <h4>Dhee Coding Lab</h4>

            <p>
              Gained practical exposure to full-stack development,
              programming concepts and development tools. Worked with
              Java technologies and explored tools including AWS, Git
              and GitHub.
            </p>
          </div>

          <div className="timeline-card education-card">
            <span className="timeline-date">POSTGRADUATE</span>

            <h3>Master of Computer Applications (MCA)</h3>

            <p>
              Completed postgraduate studies in computer applications,
              developing a foundation in software development,
              programming and emerging technologies.
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section section" id="contact">
          <div className="contact-decoration">✳</div>

          <span>05 — LET'S CONNECT</span>

          <h2>Have an idea?</h2>
          <h2 className="contact-highlight">
            Let's make it happen.
          </h2>

          <p>
            I'm always happy to connect, explore opportunities and
            discuss creative ideas.
          </p>

          <a
            className="primary-button"
            href="mailto:likhitha.y19@gmail.com"
          >
            <Mail size={17} /> Say Hello <ArrowUpRight size={17} />
          </a>

          <div className="social-links">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 /> GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin /> LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <a className="brand" href="#home">
          Likhitha<span>.</span>
        </a>

        <p>Designed with creativity & a little buttercream magic ♡</p>

        <span>© 2026 Likhitha Y</span>
      </footer>
    </div>
  );
}

export default App;

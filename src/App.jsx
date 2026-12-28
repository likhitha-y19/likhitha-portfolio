
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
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
  const audioRef = useRef(null);
const [isPlaying, setIsPlaying] = useState(false);
const [progress, setProgress] = useState(0);
const [duration, setDuration] = useState(0);

const toggleMusic = async () => {
  const audio = audioRef.current;

  if (!audio) return;

  if (isPlaying) {
    audio.pause();
    setIsPlaying(false);
  } else {
    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  }
};

const updateProgress = () => {
  const audio = audioRef.current;

  if (!audio) return;

  setProgress(audio.currentTime);
  setDuration(audio.duration || 0);
};

const formatTime = (time) => {
  if (!Number.isFinite(time)) return "0:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
};

const seekMusic = (event) => {
  const audio = audioRef.current;

  if (!audio || !duration) return;

  audio.currentTime = Number(event.target.value);
  setProgress(audio.currentTime);
};
  const [menuOpen, setMenuOpen] = useState(false);

  const roles = [
    "Software Developer",
    "AI & ML Enthusiast",
    "Full Stack Developer",
    "Digital Creator",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  const links = [
    "Home",
    "About",
    "Skills & Projects",
    "Experience",
    "Contact",
  ];

  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="brand" href="#home">
          Likhitha<span>.♡</span>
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
              href={link === "Skills & Projects" ? "#skills" : `#${link.toLowerCase()}`}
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
        <section className="hero section scrapbook-hero" id="home">

          <div className="hero-decoration decoration-one">✳</div>
          <div className="hero-decoration decoration-two">✿</div>

          <span className="hero-sticker sticker-bow" aria-hidden="true">🎀</span>
          <span className="hero-sticker sticker-heart" aria-hidden="true">♡</span>

          <motion.div
            className="hero-content scrapbook-intro"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="journal-label">✦ THE CREATIVE JOURNAL ✦</span>

            <p className="hello">A LITTLE HELLO FROM ME...</p>

            <h1>
              Likhitha <span>Y.</span>
            </h1>

            <h2>
              <span className="typing-role" key={roleIndex}>
                {roles[roleIndex]}
              </span>
            </h2>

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

            <p className="handwritten-note">
              collecting ideas & turning them into something beautiful ♡
            </p>
          </motion.div>

          <motion.div
            className="hero-art scrapbook-collage"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="scrapbook-paper scrapbook-back"></div>

            <div className="creative-desk">
              <span className="desk-tape"></span>
              <span className="desk-flower">🌷</span>
              <span className="desk-sparkle">✧</span>

              <div className="desk-heading">
                <span>MY LITTLE CORNER</span>
                <h3>Ideas in<br /><em>progress.</em></h3>
              </div>

              <div className="desk-laptop">
                <div className="laptop-screen">
                  <span>✦</span>
                  <p>hello, world!</p>
                  <small>creativity.exe ♡</small>
                </div>
                <div className="laptop-base"></div>
              </div>

              <div className="desk-note">
                <span>TO DO ✎</span>
                <p>Dream big</p>
                <p>Keep creating</p>
                <p>Stay curious ♡</p>
              </div>

              <span className="desk-bow">🎀</span>
              <span className="desk-heart">♡</span>
            </div>

            <div className="collage-stamp">
              <svg viewBox="0 0 120 110" className="heart-stamp">
                <path
                  d="M60 100 C48 87 5 59 5 32 C5 5 40 -2 60 25 C80 -2 115 5 115 32 C115 59 72 87 60 100 Z"
                  fill="#f8e5df"
                  stroke="#bd8b83"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                  strokeLinejoin="round"
                />
              </svg>

              <span>DESIGNED<br />CREATIVITY</span>
            </div>
          </motion.div>

        </section>

        

{/* ABOUT SECTION — SCRAPBOOK JOURNAL */}
<section className="section about-section" id="about">

  {/* MAGAZINE CUTOUT HEADING */}
  <motion.div
    className="section-heading scrapbook-heading"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.3 }}
    transition={{ duration: 0.8 }}
  >
    <span>✦ CHAPTER 01 · THE GIRL BEHIND THE SCREEN ✦</span>
    <h2>
      <span className="cutout-word">About</span>{" "}
      <span className="cutout-word cutout-pink">Me!</span>
    </h2>
    <p>a little collection of things that make me, me ♡</p>
  </motion.div>

  {/* SCRAPBOOK PAGE */}
  <div className="about-scrapbook-page">

    {/* DECORATIVE DOODLES */}
    <span className="scrap-doodle doodle-one">✳</span>
    <span className="scrap-doodle doodle-two">♡</span>
    <span className="scrap-doodle doodle-three">✧</span>
    <span className="scrap-doodle doodle-four">〰</span>

    {/* PROFILE PHOTO + PERSONAL DETAILS */}
    <motion.div
      className="scrap-profile-layout"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9 }}
    >

      {/* POSTAGE STAMP PHOTO */}
      <div className="scrap-photo-area">
        <span className="scrap-photo-label">a little portrait ♡</span>

        <div className="scrap-photo-stamp">
          <svg
            viewBox="0 0 340 360"
            className="flower-frame"
            role="img"
            aria-label="My profile photo"
          >
            <defs>
              <clipPath id="flowerClip">
                <path
                  d="
                    M170 8 C190 8 198 24 216 25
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
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#flowerClip)"
            />
          </svg>
        </div>

        <span className="scrap-photo-caption">Likhitha ♡</span>
        <span className="scrap-stamp-star">✳</span>
      </div>

      {/* TORN PAPER PROFILE */}
<div className="scrap-paper profile-paper">
  <span className="scrap-paper-tape"></span>

  <span className="scrap-hand-label">a few things about me...</span>

  <h3>hello, that's me!</h3>
  <p>Likhitha Y — curious mind, creative soul, and a firm believer that good ideas deserve good execution. ♡</p>

  <h3>the academic chapter:</h3>
  <p>MCA graduate. Officially done with assignments, but never done with learning. 🎓</p>

  <h3>currently obsessed with:</h3>
  <p>Web development · Creative technology · AI · Making pixels behave.</p>

  <h3>my kind of superpower:</h3>
  <p>Turning little ideas into meaningful projects (with a few debugging breaks in between).</p>

  <span className="scrap-paper-sign">always learning, always creating ♡</span>
</div>

</motion.div>

    {/* LIKES + INSPIRATION */}
    <motion.div
      className="scrap-middle-layout"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9 }}
    >

      <div className="scrap-paper scrap-likes">
        <span className="scrap-paper-tape"></span>
        <h3>Things I love ♡</h3>

        <ul>
          <li>Creating meaningful projects</li>
          <li>Exploring new technologies</li>
          <li>Creative design and details</li>
          <li>Learning something new</li>
        </ul>

        <span className="scrap-corner-flower">✿</span>
      </div>

      <div className="scrap-inspiration">
        <span className="scrap-side-doodle">✳</span>

        <div className="scrap-strip">
          <span>curiosity</span>
          <strong>✦</strong>
          <span>creativity</span>
        </div>

        <div className="scrap-strip second-strip">
          <span>learning</span>
          <strong>♡</strong>
          <span>growing</span>
        </div>

        <p className="scrap-handwriting">
          little things, big dreams...
        </p>
      </div>

    </motion.div>


{/* MUSIC PLAYER */}
<motion.div
  className="scrap-music-player"
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{ duration: 0.8 }}
>
  <audio
    ref={audioRef}
    src="/music/main-character.mp3"
    preload="metadata"
    onTimeUpdate={updateProgress}
    onLoadedMetadata={updateProgress}
    onEnded={() => setIsPlaying(false)}
  />

  <div className="scrap-album-art">
    <span>♫</span>
  </div>

  <div className="scrap-music-info">
    <span>ON REPEAT</span>
    <strong>Main Character Energy</strong>
    <p>Likhitha's little soundtrack ♡</p>
    <small>
      {formatTime(progress)} / {formatTime(duration)}
    </small>
  </div>

  <div className="scrap-music-controls">
    <button
      type="button"
      onClick={() => {
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          setProgress(0);
        }
      }}
      aria-label="Restart music"
    >
      ↻
    </button>

    <button
      type="button"
      className="scrap-play"
      onClick={toggleMusic}
      aria-label={isPlaying ? "Pause music" : "Play music"}
    >
      {isPlaying ? "Ⅱ" : "▶"}
    </button>

    <input
      type="range"
      min="0"
      max={duration || 0}
      value={Math.min(progress, duration || 0)}
      onChange={seekMusic}
      aria-label="Music progress"
    />
  </div>
</motion.div>


    {/* FAVOURITE QUOTE */}
    <motion.div
      className="scrap-quote-area"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9 }}
    >
    <div className="scrap-quote-card">
  <span className="quote-opening">“</span>
  <p>
    Not just dreaming it.
    Designing it, building it,
    and debugging it.
  </p>
  <span className="quote-closing">”</span>
</div>

      <div className="scrap-quote-decoration">
        <span>♡</span>
        <span>✿</span>
        <span>✧</span>
      </div>
    </motion.div>

    <div className="scrap-page-footer">
      <span>made of little dreams & big ideas</span>
      <span>♡ 01 / 05 ♡</span>
    </div>

  </div>
</section>


{/* MY HOBBIES — SCRAPBOOK COLLAGE */}
<motion.div
  className="hobbies-scrapbook"
  initial={{ opacity: 0, y: 35 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.15 }}
  transition={{ duration: 0.8 }}
>
  <div className="hobbies-heading">
    <span>02 — BEYOND THE SCREEN</span>
    <h2>
      Little things that <em>make me, me.</em>
    </h2>
    <p>
      A collection of things I love doing when I'm not busy creating things. ♡
    </p>
  </div>

  <div className="hobbies-collage">

    {/* PHOTOGRAPHY */}
    <motion.article
      className="hobby-card hobby-photo"
      whileHover={{ y: -8, rotate: -1 }}
    >
      <span className="hobby-tape"></span>

      <div className="hobby-image hobby-image-photo">
        <span>📷</span>
      </div>

      <span className="hobby-number">01 / CAPTURE</span>
      <h3>Photography</h3>
      <p>Collecting moments, not just pictures.</p>
      <span className="hobby-sticker">♡ memories</span>
    </motion.article>

    {/* TRAVELLING */}
    <motion.article
      className="hobby-card hobby-travel"
      whileHover={{ y: -8, rotate: 1 }}
    >
      <span className="hobby-tape"></span>

      <div className="hobby-image hobby-image-travel">
        <span>✈</span>
      </div>

      <span className="hobby-number">02 / EXPLORE</span>
      <h3>Travelling</h3>
      <p>New places, new perspectives, endless stories.</p>
      <span className="hobby-sticker">wander often</span>
    </motion.article>

    {/* CONTENT WRITING */}
    <motion.article
      className="hobby-card hobby-writing"
      whileHover={{ y: -8, rotate: -1 }}
    >
      <span className="hobby-tape"></span>

      <div className="hobby-image hobby-image-writing">
        <span>✍</span>
      </div>

      <span className="hobby-number">03 / EXPRESS</span>
      <h3>Content Writing</h3>
      <p>Turning little thoughts into meaningful words.</p>
      <span className="hobby-sticker">dear diary...</span>
    </motion.article>

    {/* WATCHING MOVIES */}
    <motion.article
      className="hobby-card hobby-movies"
      whileHover={{ y: -8, rotate: 1 }}
    >
      <span className="hobby-tape"></span>

      <div className="hobby-image hobby-image-movies">
        <span>🎬</span>
      </div>

      <span className="hobby-number">04 / IMAGINE</span>
      <h3>Watching Movies</h3>
      <p>Getting lost in stories, one film at a time.</p>
      <span className="hobby-sticker">movie nights ♡</span>
    </motion.article>

    {/* HANDMADE CRAFTS */}
    <motion.article
      className="hobby-card hobby-crafts"
      whileHover={{ y: -8, rotate: -1 }}
    >
      <span className="hobby-tape"></span>

      <div className="hobby-image hobby-image-crafts">
        <span>🎨</span>
      </div>

      <span className="hobby-number">05 / CREATE</span>
      <h3>Handmade Crafts</h3>
      <p>Making little things with a whole lot of creativity.</p>
      <span className="hobby-sticker">made with love</span>
    </motion.article>

  </div>

  <p className="hobbies-footer">
    Different hobbies, same curious heart. ♡
  </p>
</motion.div>


{/* SKILLS & PROJECTS — COMBINED SECTION */}
<section className="section creative-showcase-section" id="skills">

  {/* MAIN HEADING */}
  <motion.div
    className="creative-showcase-heading"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <span>03 — MY CREATIVE UNIVERSE</span>
    <h2>
      Skills & <em>projects.</em>
    </h2>
    <p>What I work with and what I create. ♡</p>
  </motion.div>

  {/* SKILLS INTRODUCTION */}
  <div className="showcase-subheading">
    <span>01 / MY TOOLKIT</span>
    <h3>A little bit of everything.</h3>
    <p>The technologies and tools behind my work.</p>
  </div>

  {/* SKILLS COLLECTION */}
  <div className="showcase-skills">

    <motion.article
      className="showcase-skill frontend-showcase"
      initial={{ opacity: 0, x: -90, rotate: -3 }}
      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <span className="showcase-label">01 — DESIGN THE EXPERIENCE</span>
      <h4>Frontend Development</h4>
      <p>Building interfaces that feel as good as they look.</p>
      <div className="showcase-tags">
        {["HTML", "CSS", "JavaScript", "React", "jQuery"].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
      <span className="showcase-decoration">✿</span>
    </motion.article>

    <motion.article
      className="showcase-skill backend-showcase"
      initial={{ opacity: 0, x: 90, rotate: 3 }}
      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <span className="showcase-label">02 — BUILD THE LOGIC</span>
      <h4>Programming & Backend</h4>
      <p>Working with the logic that brings applications to life.</p>
      <div className="showcase-tags">
        {["Core Java", "J2EE", "Spring Boot", "Hibernate", "Python", "REST APIs"].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
      <span className="showcase-decoration">✳</span>
    </motion.article>

    <motion.article
      className="showcase-skill database-showcase"
      initial={{ opacity: 0, y: 80, rotate: -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <span className="showcase-label">03 — STORE & CONNECT</span>
      <h4>Database & Cloud</h4>
      <p>Organising information and exploring cloud platforms.</p>
      <div className="showcase-tags">
        {["SQL", "MySQL", "AWS"].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
      <span className="showcase-decoration">♡</span>
    </motion.article>

    <motion.article
      className="showcase-skill tools-showcase"
      initial={{ opacity: 0, x: 90, rotate: 3 }}
      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <span className="showcase-label">04 — MY EVERYDAY TOOLKIT</span>
      <h4>Tools & Creative</h4>
      <p>Tools that help turn ideas into finished work.</p>
      <div className="showcase-tags">
        {["Git", "GitHub", "Canva", "AEM"].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
      <span className="showcase-decoration">✦</span>
    </motion.article>

  </div>

  {/* TRANSITION */}
  <motion.div
    className="showcase-transition"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <span>✿</span>
    <p>And here's what I've been creating...</p>
    <span>♡</span>
  </motion.div>

  {/* PROJECTS INTRODUCTION */}
  <div className="showcase-subheading projects-subheading">
    <span>02 / THINGS I'VE CREATED</span>
    <h3>Ideas turned into reality.</h3>
    <p>A few projects that represent my learning and creativity.</p>
  </div>

  {/* PROJECT SHOWCASE */}
  <div className="showcase-projects">
    {projects.map((project, index) => (
      <motion.article
        className="showcase-project"
        key={project.number}
        initial={{
          opacity: 0,
          x: index % 2 === 0 ? -90 : 90,
          rotate: index % 2 === 0 ? -2 : 2
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          rotate: 0
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      >
        <div className="showcase-project-top">
          <span>{project.number}</span>
          <span>{project.type}</span>
        </div>

        <h4>{project.name}</h4>

        <p>{project.description}</p>

        <div className="showcase-project-tags">
          {project.tags.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <span className="project-decoration">✳</span>
      </motion.article>
    ))}
  </div>

  {/* FOOTER NOTE */}
  <div className="showcase-footer-note">
    <span>✧</span>
    <p>always learning, always creating ♡</p>
    <span>✧</span>
  </div>

</section>

{/* EXPERIENCE — SCRAPBOOK JOURNAL */}
<section className="section experience-section" id="experience">

  <motion.div
    className="scrap-experience-heading"
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <span className="scrap-experience-eyebrow">
      04 — LITTLE CHAPTERS OF MY JOURNEY
    </span>

    <h2>
      Pieces of my <em>journey.</em>
    </h2>

    <p>
      A few milestones, countless lessons, and lots of growing. ♡
    </p>
  </motion.div>

  <div className="scrap-experience-pages">

    {/* INTERNSHIP PAGE */}
    <motion.article
      className="scrap-experience-page internship-page"
      initial={{ opacity: 0, x: -70, rotate: -4 }}
      whileInView={{ opacity: 1, x: 0, rotate: -1.5 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      <span className="scrap-tape internship-tape"></span>

      <span className="scrap-page-number">01 / WORK</span>

      <div className="scrap-polaroid">
        <div className="polaroid-placeholder">
          <span>✿</span>
          <p>my first professional chapter</p>
        </div>
        <span className="polaroid-caption">a little step forward ♡</span>
      </div>

      <div className="scrap-internship-content">
        <span className="scrap-date-stamp">
          MAR — AUG 2026
        </span>

        <h3>
          Learning by
          <br />
          <em>doing.</em>
        </h3>

        <h4>Java Full Stack Developer Intern</h4>

        <p className="scrap-company">
          Dhee Coding Lab
        </p>

        <p className="scrap-description">
          My first professional chapter! An opportunity to
          strengthen my development skills, gain practical
          exposure and understand how real-world applications
          come together.
        </p>

        <div className="scrap-tech-notes">
          <span>CORE JAVA</span>
          <span>J2EE</span>
          <span>SPRING BOOT</span>
          <span>HIBERNATE</span>
          <span>REACT</span>
        </div>
      </div>

      <span className="scrap-handwritten internship-note">
        where it all started!
      </span>

      <span className="scrap-flower internship-flower">✿</span>
    </motion.article>

    {/* EDUCATION PAGE */}
    <motion.article
      className="scrap-experience-page education-page"
      initial={{ opacity: 0, x: 70, rotate: 4 }}
      whileInView={{ opacity: 1, x: 0, rotate: 1.5 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
    >
      <span className="scrap-tape education-tape"></span>

      <span className="scrap-page-number">02 / EDUCATION</span>

      <div className="education-decoration">
        <span className="education-star">✳</span>
        <span className="education-doodle">✧</span>
        <span className="education-mini-note">dear future me...</span>
      </div>

      <div className="scrap-education-content">
        <span className="scrap-date-stamp">
          POSTGRADUATE JOURNEY
        </span>

        <h3>
          Growing through
          <br />
          <em>knowledge.</em>
        </h3>

        <h4>Master of Computer Applications</h4>

        <p className="scrap-company">
          MCA Graduate
        </p>

        <p className="scrap-description">
          Completed my postgraduate journey in Computer
          Applications, building a stronger foundation in
          programming, software development and technology.
        </p>

        <div className="scrap-academic-highlight">
          <span>MY MCA JOURNEY</span>
          <strong>72.5%</strong>
          <small>a chapter completed ♡</small>
        </div>
      </div>

      <span className="scrap-handwritten education-note">
        always a work in progress...
      </span>

      <span className="scrap-flower education-flower">✿</span>
    </motion.article>

  </div>

  <motion.div
    className="scrap-experience-ending"
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <span>TO BE CONTINUED...</span>
    <p>Still learning. Still creating. Still becoming. ♡</p>
  </motion.div>

</section>



{/* CONTACT SECTION — A LITTLE FAREWELL LETTER */}
<section className="contact-section section" id="contact">

  <div className="contact-scrapbook">

    <span className="contact-eyebrow">
      05 — A LITTLE NOTE FROM ME
    </span>

    <div className="contact-letter">

      <span className="letter-date">A NOTE TO THE WORLD ♡</span>

      <div className="letter-flower">✿</div>

      <h2>
        Every good story
        <br />
        <em>starts somewhere.</em>
      </h2>

      <p className="letter-message">
        Maybe ours starts with a hello.
        I'm always happy to connect, exchange ideas,
        explore opportunities and create something meaningful.
      </p>

      <div className="letter-divider">
        <span>✳</span>
        <span>♡</span>
        <span>✳</span>
      </div>

      <p className="letter-invitation">
        So, what shall we create together?
      </p>

      <a
        className="contact-letter-button"
        href="mailto:likhitha.y19@gmail.com"
      >
        <Mail />
        Say Hello
        <ArrowUpRight />
      </a>

      <div className="letter-signature">
        With curiosity & creativity,
        <strong>Likhitha ♡</strong>
      </div>

    </div>

    <div className="contact-side-note">
      <span>PIN THIS MOMENT</span>
      <p>New connections, little beginnings & big possibilities.</p>
      <span className="side-note-heart">♡</span>
    </div>

    <div className="contact-sticker contact-sticker-one">✿</div>
    <div className="contact-sticker contact-sticker-two">✳</div>
    <div className="contact-sticker contact-sticker-three">♡</div>

    <div className="contact-socials">
      <span>FIND ME AROUND THE INTERNET</span>

      <div className="social-links">
        <a
          href="https://github.com/likhitha-y19"
          target="_blank"
          rel="noreferrer"
        >
          <Code2 /> GitHub <ArrowUpRight />
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin /> LinkedIn <ArrowUpRight />
        </a>
      </div>
    </div>

  </div>

</section>

      </main>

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

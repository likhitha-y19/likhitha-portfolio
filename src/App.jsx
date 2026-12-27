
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
    "Skills",
    "Projects",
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
        <h3>things I love ♡</h3>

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
    <span>05 — BEYOND THE SCREEN</span>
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


{/* FUN FACTS — LITTLE THINGS ABOUT ME */}
<motion.div
  className="fun-facts-scrapbook"
  initial={{ opacity: 0, y: 35 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.15 }}
  transition={{ duration: 0.8 }}
>
  <div className="fun-facts-heading">
    <span>06 — THE LITTLE DETAILS</span>
    <h2>
      Little things you should <em>know.</em>
    </h2>
    <p>A few random things that make me, well... me! ♡</p>
  </div>

  <div className="fun-facts-grid">

    <motion.div className="fun-fact-card fact-paris" whileHover={{ y: -6, rotate: -2 }}>
      <span className="fact-tape"></span>
      <span className="fact-icon">🗼</span>
      <span className="fact-label">THE DREAM DESTINATION</span>
      <h3>Paris, someday!</h3>
      <p>A camera in hand and a thousand memories to make.</p>
      <span className="fact-handwriting">à bientôt ♡</span>
    </motion.div>

    <motion.div className="fun-fact-card fact-coffee" whileHover={{ y: -6, rotate: 2 }}>
      <span className="fact-tape"></span>
      <span className="fact-icon">🧋</span>
      <span className="fact-label">MY FAVOURITE DRINK</span>
      <h3>Cold coffee</h3>
      <p>Because some things are better served chilled.</p>
      <span className="fact-handwriting">coffee first!</span>
    </motion.div>

    <motion.div className="fun-fact-card fact-night" whileHover={{ y: -6, rotate: -2 }}>
      <span className="fact-tape"></span>
      <span className="fact-icon">🌙</span>
      <span className="fact-label">MY NATURAL HABITAT</span>
      <h3>Night owl</h3>
      <p>My mind has its own working hours.</p>
      <span className="fact-handwriting">after dark ✦</span>
    </motion.div>

    <motion.div className="fun-fact-card fact-colors" whileHover={{ y: -6, rotate: 2 }}>
      <span className="fact-tape"></span>
      <span className="fact-icon">🖤</span>
      <span className="fact-label">MY COLOUR PALETTE</span>
      <h3>Black & Burgundy</h3>
      <p>A little bold, a little timeless.</p>
      <span className="fact-handwriting">forever favourites ♡</span>
    </motion.div>

    <motion.div className="fun-fact-card fact-manifest" whileHover={{ y: -6, rotate: -2 }}>
      <span className="fact-tape"></span>
      <span className="fact-icon">✨</span>
      <span className="fact-label">A THING I BELIEVE IN</span>
      <h3>Manifestation</h3>
      <p>Dream it, believe it, become it.</p>
      <span className="fact-handwriting">everything starts within ♡</span>
    </motion.div>

  </div>

  <p className="fun-facts-footer">
    A little mystery, a lot of dreams. ♡
  </p>
</motion.div>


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

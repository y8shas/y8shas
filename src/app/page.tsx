const projects = [
  {
    number: "01",
    name: "ChatGptBot",
    description:
      "An AI chatbot built with Python, designed to bring conversational AI into a familiar chat experience.",
    tags: ["Python", "AI", "Telegram"],
    href: "https://github.com/y8shas/ChatGptBot",
    featured: true,
  },
  {
    number: "02",
    name: "Google Drive Telegram Bot",
    description:
      "Manage Google Drive files and everyday storage workflows directly through Telegram.",
    tags: ["Python", "Google Drive", "Telegram"],
    href: "https://github.com/y8shas/google-drive-telegram-bot",
    featured: true,
  },
  {
    number: "03",
    name: "File-Sharing-Bot",
    description:
      "A Telegram-based file sharing tool focused on convenient access and delivery.",
    tags: ["Python", "File sharing", "Automation"],
    href: "https://github.com/y8shas/File-Sharing-Bot",
    featured: false,
  },
  {
    number: "04",
    name: "TG-FileStore",
    description:
      "A Telegram-powered file storage project for organizing and retrieving files.",
    tags: ["Python", "Storage", "Telegram"],
    href: "https://github.com/y8shas/TG-FileStore",
    featured: false,
  },
  {
    number: "05",
    name: "xruncode",
    description:
      "A command execution bot project written in Go.",
    tags: ["Go", "Bots", "Developer tools"],
    href: "https://github.com/y8shas/xruncode",
    featured: false,
  },
  {
    number: "06",
    name: "StreamSearchRoBot",
    description:
      "Search and media automation workflows, delivered through a Telegram bot.",
    tags: ["Python", "Search", "Media"],
    href: "https://github.com/y8shas/StreamSearchRoBot",
    featured: false,
  },
  {
    number: "07",
    name: "Musicder-Bot",
    description:
      "A bot project exploring useful music and media experiences.",
    tags: ["Python", "Music", "Telegram"],
    href: "https://github.com/y8shas/Musicder-Bot",
    featured: false,
  },
  {
    number: "08",
    name: "URLuploader-With-Hotstar",
    description:
      "A URL-based media workflow automation project.",
    tags: ["Python", "Media", "Automation"],
    href: "https://github.com/y8shas/URLuploader-With-Hotstar",
    featured: false,
  },
  {
    number: "09",
    name: "Terminal-Bot",
    description:
      "A Telegram interface for shell-related workflows and terminal automation.",
    tags: ["Python", "Linux", "Telegram"],
    href: "https://github.com/y8shas/Terminal-Bot",
    featured: false,
  },
  {
    number: "10",
    name: "shell-bot",
    description:
      "A practical bot project for streamlining terminal automation workflows.",
    tags: ["Python", "Shell", "Automation"],
    href: "https://github.com/y8shas/shell-bot",
    featured: false,
  },
];

const skills = [
  "Python",
  "Go",
  "Telegram Bots",
  "AI & Automation",
  "Linux",
  "Docker",
  "Bash",
  "Git",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "AWS",
  "Azure",
  "Google Cloud",
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.62 10.62 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Yash home">
          <span className="wordmark-mark">y.</span>
          <span>Yash</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#toolbox">Toolbox</a>
        </nav>
        <a className="nav-contact" href="mailto:y8shas@gmail.com">
          Let&apos;s talk <ArrowIcon />
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR INTERESTING PROJECTS</div>
          <h1>Building useful things<br />with <span className="accent-text">code & curiosity.</span></h1>
          <p className="hero-description">
            Hey, I&apos;m Yash — a Python developer building Telegram bots,
            automation tools, and backend systems that solve real problems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <span className="button-arrow">↓</span></a>
            <a className="button button-quiet" href="mailto:y8shas@gmail.com">Get in touch <ArrowIcon /></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/y8shas" target="_blank" rel="noreferrer"><GithubIcon /> github.com/y8shas <ArrowIcon /></a>
            <span className="social-divider" />
            <a href="mailto:y8shas@gmail.com">y8shas@gmail.com <ArrowIcon /></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Code terminal illustration">
          <div className="glow-orb" />
          <div className="terminal-card">
            <div className="terminal-top"><div className="window-dots"><i /><i /><i /></div><span>~/yash/building</span><span className="terminal-menu">···</span></div>
            <div className="terminal-content">
              <div className="terminal-line"><span className="line-number">01</span><span><b className="code-purple">const</b> builder = {`{`}</span></div>
              <div className="terminal-line indent"><span className="line-number">02</span><span>focus: <b className="code-green">&quot;automation&quot;</b>,</span></div>
              <div className="terminal-line indent"><span className="line-number">03</span><span>craft: <b className="code-green">&quot;useful tools&quot;</b>,</span></div>
              <div className="terminal-line indent"><span className="line-number">04</span><span>stack: [<b className="code-orange">&quot;Python&quot;</b>, <b className="code-orange">&quot;Go&quot;</b>]</span></div>
              <div className="terminal-line"><span className="line-number">05</span><span>{`}`};</span></div>
              <div className="terminal-line output"><span className="line-number">06</span><span><span className="prompt">➜</span> shipping good ideas<span className="cursor" /></span></div>
            </div>
            <div className="terminal-footer"><span><i className="footer-pulse" /> all systems operational</span><span>UTF-8&nbsp; · &nbsp;Python</span></div>
          </div>
          <div className="floating-chip chip-one"><span>✳</span> Thoughtful automation</div>
          <div className="floating-chip chip-two"><span className="chip-bracket">{`{ }`}</span> Built to be useful</div>
        </div>
        <a href="#about" className="scroll-hint"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip" id="about">
        <div className="section-label"><span>01</span> A LITTLE ABOUT ME</div>
        <div className="intro-content">
          <h2>Small tools can make<br />a <span className="accent-text">big difference.</span></h2>
          <div className="intro-text">
            <p>I like turning repetitive, everyday problems into straightforward software. My work centers on Telegram bots, AI-powered workflows, cloud storage integrations, and reliable backend tools.</p>
            <p>From the first idea to deployment, I care about building things that are practical, approachable, and genuinely useful.</p>
            <a className="text-link" href="https://github.com/y8shas?tab=repositories" target="_blank" rel="noreferrer">More about what I build <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div><div className="section-label"><span>02</span> SELECTED WORK</div><h2>Projects I&apos;ve <span className="accent-text">built.</span></h2></div>
          <a className="all-projects-link" href="https://github.com/y8shas?tab=repositories" target="_blank" rel="noreferrer">All repositories <ArrowIcon /></a>
        </div>
        <p className="section-intro">A few bots, utilities, and automation projects from my GitHub.</p>
        <div className="project-grid">
          {projects.map((project) => (
            <a className={`project-card${project.featured ? " project-featured" : ""}`} href={project.href} target="_blank" rel="noreferrer" key={project.name}>
              <div className="project-card-top"><span className="project-number">{project.number} / 10</span><span className="project-icon"><ArrowIcon /></span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="toolbox-section" id="toolbox">
        <div className="toolbox-copy"><div className="section-label"><span>03</span> MY TOOLBOX</div><h2>Tools for getting<br />things <span className="accent-text">done.</span></h2><p>The technologies I reach for when building bots, backends, and automation workflows.</p></div>
        <div className="skill-cloud">{skills.map((skill, index) => <span className={`skill-pill${index < 3 ? " skill-highlight" : ""}`} key={skill}><i />{skill}</span>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-glow" />
        <div className="section-label"><span>04</span> WHAT&apos;S NEXT?</div>
        <h2>Have something in mind?<br /><span className="accent-text">Let&apos;s make it happen.</span></h2>
        <p>I&apos;m always up for talking about bots, automation, or a good new idea.</p>
        <a className="button button-primary contact-button" href="mailto:y8shas@gmail.com">Say hello <ArrowIcon /></a>
      </section>

      <footer className="footer">
        <a className="wordmark" href="#home"><span className="wordmark-mark">y.</span><span>Yash</span></a>
        <span>Designed with care · Built with code</span>
        <a href="https://github.com/y8shas" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
      </footer>
    </main>
  );
}

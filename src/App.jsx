import React, { useEffect, useState } from "react";

/* ── Dynamic Experience Helper ──────────────────── */

const CAREER_START_DATE = new Date(2024, 8, 1); // Sept 2024

function formatUnit(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function getExperienceSummary(startDate, now = new Date()) {
  if (now <= startDate) {
    return {
      years: 0,
      months: 0,
      label: "0 mos",
      yearsPlusLabel: "< 1 Year",
      isoDuration: "P0M",
    };
  }

  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();

  if (now.getDate() < startDate.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const parts = [];
  if (years > 0) parts.push(formatUnit(years, "yr", "yrs"));
  if (months > 0 || parts.length === 0) parts.push(formatUnit(months, "mo", "mos"));

  const yearsPlusLabel =
    years >= 1 ? `${years}+ ${years === 1 ? "Year" : "Years"}` : formatUnit(months, "Month", "Months");

  return {
    years,
    months,
    label: parts.join(" "),
    yearsPlusLabel,
    isoDuration: `P${years}Y${months}M`,
  };
}

function useExperienceSummary(startDate) {
  const [summary, setSummary] = useState(() => getExperienceSummary(startDate));

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSummary(getExperienceSummary(startDate));
    }, 60_000);

    return () => clearInterval(intervalId);
  }, [startDate]);

  return summary;
}

/* ── Data ─────────────────────────────────────────── */

const projects = [
  {
    number: "01",
    title: "Playbook Management System",
    category: "Enterprise Legal Tech",
    description:
      "Designed a structured authoring platform that lets legal teams create, version, and distribute negotiation playbooks segmented by jurisdiction — cutting manual review cycles significantly.",
    tags: [ "ASP.NET Core", "Dapper", "PostgreSQL", "REST API"],
  },
  {
    number: "02",
    title: "Compliance Validation Engine",
    category: "Multi-Tenant Security",
    description:
      "Built a rule-based engine that cross-validates contract clauses against regulatory standards, operating in a rigorously isolated multi-tenant environment to keep client data separated.",
    tags: [".ASP.NET Core", "REST API", "Dapper", "PostgreSQL"],
  },
  {
    number: "03",
    title: "AI-Powered Word Extension",
    category: "Office Productivity",
    description:
      "Shipped a Microsoft Word add-in that embeds AI-assisted document rewriting, inline translation, and context-sensitive suggestions directly into the editing experience via Office.js.",
    tags: ["React", "Office.js", "JavaScript"],
  },
  {
    number: "04",
    title: "Outlook Document Converter",
    category: "Email Workflow",
    description:
      "Delivered an Outlook add-in with drag-and-drop PDF conversion, enabling teams to standardize email and attachment exports into consistent PDF formats without leaving their inbox.",
    tags: ["React", "Redux-Saga", "Office.js", "JavaScript", "PDF Engine"],
  },
];

/* Skill categories directly from resume & LinkedIn core areas */
const skillCategories = [
  {
    label: "Languages",
    skills: ["C#", "SQL", "Python"],
  },
  {
    label: "Frameworks",
    skills: ["ASP.NET Core", "React", "Angular", "Office.js", "Django", "ADO.NET"],
  },
  {
    label: "Databases",
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    label: "Frontend",
    skills: ["HTML", "CSS", "Bootstrap"],
  },
  {
    label: "Tools",
    skills: [
      "Git",
      "AWS",
      "Azure DevOps",
      "GitHub Actions",
      "Postman",
      "Storybook",
      "Visual Studio",
      "Figma",
      "Confluence",
      "SonarQube",
    ],
  },
  {
    label: "AI-Assisted Dev",
    skills: ["GitHub Copilot", "Claude AI"],
  },
  {
    label: "Concepts",
    skills: ["REST APIs", "OOP", "SDLC", "Agile", "CI/CD", "JSON", "XML"],
  },
  {
    label: "Delivery & Leadership",
    skills: ["Backup Lead", "Team Coordination", "Task Tracking", "Project Delivery"],
  },
];

/* Core skills kept for hero / stack focus area (9 items = balanced 3x3 grid) */
const coreSkills = [
  { name: ".NET / ASP.NET Core", icon: "⚡", category: "Backend Engineering" },
  { name: "C#", icon: "🔷", category: "Primary Language" },
  { name: "React", icon: "⚛️", category: "Frontend Development" },
  { name: "Angular", icon: "🔺", category: "Frontend Framework" },
  { name: "PostgreSQL", icon: "🐘", category: "Relational Database" },
  { name: "Dapper", icon: "🗄️", category: "Micro-ORM & Data Access" },
  { name: "Office.js", icon: "📎", category: "Word & Outlook Add-ins" },
  { name: "RESTful APIs", icon: "🌐", category: "Service Design" },
  { name: "Azure DevOps & Git", icon: "🔁", category: "Agile & CI/CD" },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    university: "APJ Abdul Kalam Technological University",
    college: "Amal Jyothi College of Engineering",
    cgpa: "8.44",
    years: "2022 – 2024",
    badge: "MCA",
  },
  {
    degree: "B.Sc. Mathematics",
    university: "Kerala University",
    college: "KSMDB College",
    cgpa: "7.88",
    years: "2019 – 2022",
    badge: "BSc",
  },
];

const certifications = [
  {
    title: "AWS Academy Graduate (Cloud)",
    issuer: "Amazon Web Services",
    detail: "Cloud Foundations",
    icon: "☁️",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL — IIT Kanpur",
    detail: "Cloud Computing Certification",
    icon: "🎓",
  },
  {
    title: "VMware IT Academy",
    issuer: "VMware",
    detail: "Virtualization & Cloud",
    icon: "🖥️",
  },
  {
    title: "React & HTML/CSS",
    issuer: "Udemy",
    detail: "Frontend Development",
    icon: "⚛️",
  },
];

const focusAreas = [
  {
    icon: "🖥️",
    title: "Backend Systems & APIs",
    desc: "ASP.NET Core REST APIs, Dapper, PostgreSQL & database migrations",
  },
  {
    icon: "⚛️",
    title: "React & Angular Frontends",
    desc: "Responsive, component-driven web applications & clean API integration",
  },
  {
    icon: "📎",
    title: "Microsoft Office Add-ins",
    desc: "AI-assisted Word & Outlook productivity features via Office.js",
  },
];

/* ── Icons ─────────────────────────────────────────── */

function ArrowUpRight() {
  return (
    <svg
      className="arrow-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

/* ── App ─────────────────────────────────────────── */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const experience = useExperienceSummary(CAREER_START_DATE);

  return (
    <div className="site">
      {/* ── Navigation ── */}
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">AR</span>
            <span className="brand-name">Anjali Raj</span>
          </a>

          <button
            className="menu-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#work" onClick={closeMenu}>Experience</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#stack" onClick={closeMenu}>Skills</a>
            <a href="#education" onClick={closeMenu}>Education</a>
            <a href="#certifications" onClick={closeMenu}>Certifications</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        </nav>
      </header>

      <main>
        {/* ── Hero ── */}
        <section id="home" className="hero">
          <div className="container">
            {/* Status badge */}
            <div className="eyebrow">
              <span className="status-dot" />
              <span className="status-text">SOFTWARE ENGINEER · TRIVANDRUM, KERALA</span>
            </div>

            {/* Headline */}
            <h1>
              Full-Stack Engineer building{" "}
              <span className="highlight-text">scalable software for real-world workflows.</span>
            </h1>

            {/* Bio */}
            <p className="hero-text">
              Software Engineer with 2+ years of experience in full-stack development, specializing
              in <strong>.NET</strong>, <strong>ASP.NET Core</strong>, <strong>React</strong>,{" "}
              <strong>Angular</strong> and SQL databases. Experienced in developing{" "}
              <strong>REST APIs</strong> and implementing features for{" "}
              <strong>Microsoft Word &amp; Outlook add-ins</strong>, contributing to legal technology
              solutions and delivering scalable, production-ready applications in{" "}
              <strong>Agile</strong> environments. Proficient in <strong>Git</strong>,{" "}
              <strong>Azure DevOps</strong>, and modern software development practices.
            </p>

            {/* CTAs */}
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View My Work <ArrowUpRight />
              </a>
              <a className="button button-secondary" href="#contact">
                Let's Connect <ArrowUpRight />
              </a>
            </div>

            {/* Focus cards */}
            <div className="hero-focus-grid">
              {focusAreas.map((f) => (
                <div className="focus-card" key={f.title}>
                  <span className="focus-card-icon">{f.icon}</span>
                  <strong>{f.title}</strong>
                  <span>{f.desc}</span>
                </div>
              ))}
            </div>

            {/* Metrics bar */}
            <div className="stats-bar">
              <div className="stat-item">
                <span className="stat-label">EXPERIENCE</span>
                <strong className="stat-value">
                  <time dateTime={experience.isoDuration}>{experience.yearsPlusLabel}</time>
                </strong>
                <span className="stat-sub">{experience.label} · Production</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">PRIMARY STACK</span>
                <strong className="stat-value">.NET &amp; React</strong>
                <span className="stat-sub">ASP.NET Core · Angular · SQL</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">SPECIALTY</span>
                <strong className="stat-value">Office.js</strong>
                <span className="stat-sub">Word &amp; Outlook Add-ins</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">CURRENT ROLE</span>
                <strong className="stat-value">Appfabs</strong>
                <span className="stat-sub">Software Engineer</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── #01 Experience ── */}
        <section id="work" className="section divider-section">
          <div className="container">
            <SectionHeading
              title="Work Experience"
              subtitle="Where I've built, coordinated, and shipped production software"
            />

            <article className="experience-card">
              <div className="experience-header">
                <div className="exp-left">
                  <div className="company-badge">AI</div>
                  <div className="company-details">
                    <h3>Appfabs Innovation Pvt. Ltd.</h3>
                    <p className="company-role">Software Engineer</p>
                  </div>
                </div>
                <div className="experience-meta">
                  <span className="badge-pill">
                    09/2024 — Present · <time dateTime={experience.isoDuration}>{experience.label}</time>
                  </span>
                  <span className="location-text">Trivandrum, Kerala · Full-Time</span>
                </div>
              </div>

              <div className="experience-body">
                <ul className="achievement-list">
                  <li>
                    Developed and maintained backend applications and <strong>REST APIs</strong>{" "}
                    using <strong>C#</strong>, <strong>ASP.NET Core</strong>,{" "}
                    <strong>Dapper (Micro-ORM)</strong>, and <strong>PostgreSQL</strong>, focusing on
                    scalable, secure, and maintainable solutions.
                  </li>
                  <li>
                    Developed and enhanced frontend components using <strong>React</strong> and{" "}
                    <strong>Angular</strong>, integrating REST APIs to deliver responsive and
                    user-friendly web application features.
                  </li>
                  <li>
                    Built Microsoft <strong>Word</strong> and <strong>Outlook</strong> Add-in
                    features using <strong>React</strong> and <strong>Office.js</strong> supporting
                    AI-assisted document editing, smart text replacement, translation, and email and
                    attachment <strong>PDF conversion</strong>.
                  </li>
                  <li>
                    Implemented database migrations, <strong>unit and integration tests</strong>, and
                    code quality improvements using <strong>SonarQube</strong> to enhance application
                    reliability and maintainability.
                  </li>
                  <li>
                    Collaborated with cross-functional teams in <strong>Agile</strong> environments,
                    using <strong>Git</strong> and <strong>Azure DevOps</strong> for version control,
                    code reviews, and development workflows.
                  </li>
                  <li>
                    Took on <strong>Backup Lead</strong> responsibilities alongside engineering
                    delivery — supporting team coordination, tracking task progress, facilitating
                    communication, following up on deliverables, and helping address blockers.
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        {/* ── #02 Projects ── */}
        <section id="projects" className="section divider-section">
          <div className="container">
            <SectionHeading
              title="Featured Projects"
              subtitle="Selected work from my time at Appfabs"
            />

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-card-top">
                    <span className="project-number">{project.number}</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="github-banner">
              <div className="github-info">
                <h3>More on GitHub</h3>
                <p>Side projects, experiments, and code samples live here.</p>
              </div>
              <a
                className="button button-outline"
                href="https://github.com/a-njali-raj"
                target="_blank"
                rel="noreferrer"
              >
                github.com/a-njali-raj <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        {/* ── #03 Skills ── */}
        <section id="stack" className="section divider-section">
          <div className="container">
            <SectionHeading
              title="Technology Stack"
              subtitle="Languages, frameworks, databases, and tools I work with"
            />

            <div className="stack-section">
              {/* Core 6 cards */}
              <div className="stack-group-title">CORE SKILLS</div>
              <div className="core-grid">
                {coreSkills.map((skill) => (
                  <div className="core-card" key={skill.name}>
                    <span className="core-icon">{skill.icon}</span>
                    <div className="core-info">
                      <strong>{skill.name}</strong>
                      <span>{skill.category}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Categorised skill groups */}
              <div className="skill-categories">
                {skillCategories.map((cat) => (
                  <div className="skill-category" key={cat.label}>
                    <div className="skill-category-label">{cat.label.toUpperCase()}</div>
                    <div className="skill-pills">
                      {cat.skills.map((s) => (
                        <span className="secondary-pill" key={s}>{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── #04 Education ── */}
        <section id="education" className="section divider-section">
          <div className="container">
            <SectionHeading
              title="Education"
              subtitle="Academic background that shaped my analytical thinking"
            />

            <div className="education-list">
              {education.map((edu) => (
                <article className="edu-card" key={edu.degree}>
                  <div className="edu-left">
                    <div className="edu-badge">{edu.badge}</div>
                    <div className="edu-details">
                      <h3>{edu.degree}</h3>
                      <p className="edu-university">{edu.university}</p>
                      <p className="edu-college">{edu.college}</p>
                    </div>
                  </div>
                  <div className="edu-right">
                    <span className="badge-pill">{edu.years}</span>
                    <div className="cgpa-badge">
                      <span className="cgpa-label">CGPA</span>
                      <strong className="cgpa-value">{edu.cgpa}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── #05 Certifications ── */}
        <section id="certifications" className="section divider-section">
          <div className="container">
            <SectionHeading
              title="Certifications"
              subtitle="Credentials earned through structured learning programmes"
            />

            <div className="cert-grid">
              {certifications.map((cert) => (
                <div className="cert-card" key={cert.title}>
                  <span className="cert-icon">{cert.icon}</span>
                  <div className="cert-info">
                    <strong className="cert-title">{cert.title}</strong>
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-detail">{cert.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── #06 About ── */}
        <section id="about" className="section divider-section">
          <div className="container">
            <SectionHeading
              title="About Me"
              subtitle="Background & the way I approach problems"
            />

            <div className="about-content">
              <p>
                I'm a Software Engineer with 2+ years of full-stack development experience at{" "}
                <strong>Appfabs Innovation Pvt. Ltd.</strong>, contributing to legal technology
                solutions and production-ready applications in Agile environments. My work spans{" "}
                <strong>ASP.NET Core</strong> backend systems, <strong>REST APIs</strong>,{" "}
                <strong>Dapper</strong>, <strong>PostgreSQL</strong>, <strong>React</strong>,{" "}
                <strong>Angular</strong>, and Microsoft Word and Outlook add-ins built with{" "}
                <strong>Office.js</strong>.
              </p>
              <p>
                Alongside my technical responsibilities, I take on <strong>Backup Lead</strong>{" "}
                responsibilities — supporting team coordination, tracking task progress,
                facilitating communication, following up on deliverables, and helping address
                blockers to ensure smooth project execution.
              </p>
              <p>
                Backed by an <strong>MCA from APJ Abdul Kalam Technological University</strong>{" "}
                (CGPA 8.44) and a <strong>B.Sc. in Mathematics from Kerala University</strong>{" "}
                (CGPA 7.88), I enjoy collaborating with cross-functional teams, solving technical
                challenges, and contributing to effective project delivery.
              </p>

              <div className="about-highlights">
                <div className="highlight-box">
                  <span>CURRENT ROLE</span>
                  <strong>Software Engineer</strong>
                </div>
                <div className="highlight-box">
                  <span>EDUCATION</span>
                  <strong>MCA &amp; B.Sc. Mathematics</strong>
                </div>
                <div className="highlight-box">
                  <span>BASED IN</span>
                  <strong>Trivandrum, Kerala</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── #07 Contact ── */}
        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="contact-heading">
              <h2>Let's Work Together</h2>
              <p>
                Whether you have a role in mind, a project idea, or just want to talk tech —
                my inbox is open. I'll do my best to respond promptly.
              </p>
            </div>

            <div className="contact-table">
              <a href="mailto:anjalyrajkp@gmail.com" className="contact-row">
                <span className="contact-type">EMAIL</span>
                <span className="contact-value">anjalyrajkp@gmail.com</span>
                <ArrowUpRight />
              </a>

              <a
                href="https://linkedin.com/in/anjali-raj032001"
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <span className="contact-type">LINKEDIN</span>
                <span className="contact-value">linkedin.com/in/anjali-raj032001</span>
                <ArrowUpRight />
              </a>

              <a
                href="https://github.com/a-njali-raj"
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <span className="contact-type">GITHUB</span>
                <span className="contact-value">github.com/a-njali-raj</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Anjali Raj</span>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div className="section-title-wrap">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

export default App;
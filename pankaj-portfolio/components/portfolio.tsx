"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness,
  Check, Code2, ExternalLink, Github, Linkedin, Mail, Menu, Phone,
  Send, Sparkles, X, Layers3, Database, MonitorSmartphone, Cpu, Play, Maximize2
} from "lucide-react";

const skills = [
  { title: "Frontend", icon: Code2, items: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "React Native", "Redux", "Tailwind CSS", "HTML5 & CSS3"] },
  { title: "Backend & APIs", icon: Layers3, items: ["Python", "Flask", "Django", "Django REST Framework", "Node.js", "RESTful APIs"] },
  { title: "Data & Testing", icon: Database, items: ["MySQL", "MongoDB", "SQL", "Jest", "Pytest"] },
  { title: "AI & Engineering", icon: BrainCircuit, items: ["LLM integrations", "Prompt Engineering", "GitHub Copilot", "Cursor", "Claude Code", "ChatGPT", "DSA", "Code Reviews"] }
];

const projects: { number: string; name: string; type: string; description: string; contribution: string; stack: string[]; mark: string; className: string; link?: string; secondaryLink?: string; videoLink?: string }[] = [
  {
    number: "01",
    name: "Touchstone AI Factory",
    type: "AI infrastructure · Full stack",
    description: "An industrial-grade AI infrastructure validation platform for testing and optimizing GPU clusters, cloud environments, and AI/ML workloads.",
    contribution: "Owned end-to-end development of the Test Plan feature, allowing customers to group multiple Test Suites into a single execution and simplify validation workflows.",
    stack: ["React", "TypeScript", "Python", "Flask", "REST APIs"],
    mark: "TAF",
    className: "project-lime",
    videoLink: "https://voereir.com/videos",
    link: "https://voereir.com/touchstone-ai-factory",
    secondaryLink: "https://voereir.com/touchstone"
  },
  {
    number: "02",
    name: "VEDA (Touchstone Intelligence)",
    type: "Conversational AI · Frontend",
    description: "An AI-powered conversational assistant designed to support context-aware interactions.",
    contribution: "Developed frontend integrations, AI API integration, context-aware interactions, and Markdown rendering.",
    stack: ["React", "TypeScript", "AI APIs", "Markdown"],
    mark: "VEDA",
    className: "project-violet",
    link: "https://voereir.com/touchstone#touchstone-intelligence"
  },
  {
    number: "03",
    name: "Five Stone Tax Advisers",
    type: "Property tax · Client portal",
    description: "A client-facing portal for a Texas-based tax firm, helping residential and commercial property owners begin their property tax reduction process online.",
    contribution: "Built a guided county-based onboarding flow, reusable responsive UI, registration and authentication experiences, and REST API integrations for county and client data.",
    stack: ["React", "TypeScript", "REST APIs"],
    mark: "FST",
    className: "project-blue",
    link: "https://portal.fivestonetax.com/"
  },
  {
    number: "04",
    name: "RechargeMojo",
    type: "Web & mobile · Application",
    description: "Web and mobile application development focused on responsive interfaces and user-friendly functionality.",
    contribution: "Contributed to RechargeMojo and RechargeCube mobile application development and its supporting admin panel, integrating APIs and business workflows.",
    stack: ["React", "React Native", "JavaScript", "REST APIs"],
    mark: "RM",
    className: "project-orange",
    link: "https://rechargemojo.com/"
  },
  {
    number: "05",
    name: "Snapmint",
    type: "Fintech · Application modules",
    description: "Fintech application development focused on interactive user interfaces and dynamic frontend modules.",
    contribution: "Contributed to frontend modules and integrated REST APIs and payment-related functionality.",
    stack: ["React", "JavaScript", "TypeScript", "REST APIs"],
    mark: "SN",
    className: "project-pink",
    link: "https://snapmint.com/"
  },
  {
    number: "06",
    name: "J&F Web Portal",
    type: "Corporate website · Engineering consultancy",
    description: "A corporate web portal for J&F India, presenting its engineering consultancy services, industry markets, and global project capabilities.",
    contribution: "Contributed to frontend development by building responsive UI components and supporting the website experience across devices.",
    stack: ["HTML", "CSS", "JavaScript", "jQuery", "Angular"],
    mark: "J&F",
    className: "project-blue",
    link: "https://www.jf-india.in/"
  },
  {
    number: "07",
    name: "Lilb",
    type: "Web application · Frontend",
    description: "A responsive web application focused on intuitive user interfaces and seamless user experiences.",
    contribution: "Implemented reusable frontend components and integrated APIs to support application functionality.",
    stack: ["React", "JavaScript", "HTML", "CSS", "REST APIs"],
    mark: "L",
    className: "project-cyan",
    link: "https://www.lilb.it/"
  }
];

const experience = [
  {
    role: "MTS - 2",
    company: "VoerEir AB Pvt Ltd",
    period: "Feb 2024 — Present",
    location: "Noida, India · Hybrid",
    points: [
      "Contributing to Touchstone AI Factory, an industrial-grade AI infrastructure validation platform for GPU clusters, cloud environments, and AI/ML workloads.",
      "Owned end-to-end development of the Test Plan feature, enabling multiple Test Suites to run in a single execution.",
      "Developing frontend integrations for Touchstone AI Factory and VEDA, including context-aware interactions, AI API integration, and Markdown rendering.",
      "Building full-stack features with React, TypeScript, Python, and Flask, including REST APIs, business logic, unit tests, and performance optimizations."
    ]
  },
  {
    role: "Senior React Developer",
    company: "Vaionex Corporation APAC Pvt Ltd",
    period: "Aug 2023 — Jan 2024",
    location: "Noida, India",
    points: [
      "Developed responsive, high-performance interfaces using React.js and JavaScript.",
      "Designed reusable components and followed scalable frontend architecture practices.",
      "Worked on application performance, maintainability, and user experience improvements."
    ]
  },
  {
    role: "React Developer",
    company: "HashStudioz Technologies Pvt Ltd",
    period: "Jun 2022 — Jul 2023",
    location: "Noida, India",
    points: [
      "Developed client-facing web portals for US and UK property tax markets.",
      "Built reusable React components and integrated REST APIs for property data, tax documents, and communication workflows."
    ]
  },
  {
    role: "React Developer",
    company: "RCUBE Planet Pvt Limited",
    period: "Jul 2021 — May 2022",
    location: "Gurgaon, India",
    points: [
      "Developed dynamic single-page applications using React, JavaScript, and TypeScript.",
      "Worked on fintech modules and integrated payment gateways through REST APIs."
    ]
  },
  {
    role: "Associate Software Developer — Trainee",
    company: "J&F India Pvt Limited",
    period: "Oct 2020 — May 2021",
    location: "Noida, India",
    points: [
      "Developed responsive UI components using HTML, CSS, JavaScript, and jQuery.",
      "Built foundational experience with Angular and frontend development practices."
    ]
  },
  {
    role: "Full Stack Developer — Intern",
    company: "Lara Technologies",
    period: "Aug 2020 — Oct 2020",
    location: "Hyderabad, India · Remote",
    points: [
      "Built foundational to advanced Java programming knowledge through hands-on training.",
      "Learned Java server-side development, Servlets, and JSTL from fundamentals to advanced concepts."
    ]
  },
];

const certifications = [
  "Advanced React: Design System, Design Patterns, Performance — Udemy (March 2026)",
  "Problem Solving Skills — HackerRank (September 2020)",
  "Database Management Systems — NPTEL, IIT Kharagpur (September 2020)",
  "Internet of Things (IoT) with Raspberry Pi 3 — Techieniest (July 2019)",
  "Core Java — Acadview (June 2018)",
  "Python — SoloLearn (June 2017)",
  "C++ — SoloLearn (March 2017)"
];

const navItems = [
  ["About", "#about"], ["Skills", "#skills"], ["Work", "#work"], ["Experience", "#experience"], ["Contact", "#contact"]
];

function SectionHeading({ eyebrow, title, detail }: { eyebrow: string; title: string; detail?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activePreview, setActivePreview] = useState<{ title: string; url: string } | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("pankaj10664@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:pankaj10664@gmail.com";
    }
  };

  return (
    <main onClickCapture={(event) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest("a") as HTMLAnchorElement | null;
      if (!anchor || anchor.closest(".preview-controls")) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("http://") || href.startsWith("https://") || href === "/resume.pdf") {
        event.preventDefault();
        setActivePreview({ title: anchor.textContent?.trim() || (href === "/resume.pdf" ? "Resume" : "Website preview"), url: href === "/resume.pdf" ? href : href });
      }
    }}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Pankaj Kumar home"><span className="brand-mark">P</span><span>Pankaj<span className="brand-period">.</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      {menuOpen && <nav className="mobile-nav">{navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="pulse-dot" /> Open to exciting opportunities</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .08 }}>
            Building digital<br />experiences that <span className="gradient-text">work beautifully.</span>
          </motion.h1>
          <motion.p className="hero-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .16 }}>
            I&apos;m <strong>Pankaj Kumar</strong> — a Software Engineer focused on frontend engineering, full-stack product development, and AI-powered applications.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .24 }}>
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-quiet" href="/resume.pdf" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16} /></a>
          </motion.div>
          <div className="hero-meta">
            <span><span className="meta-line" /> Based in India</span>
            <span>5+ years building for the web</span>
          </div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .15 }}>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-card hero-card-main">
            <div className="card-topline"><span className="window-dots"><i /><i /><i /></span><span className="mono-label">ENGINEERING / 001</span></div>
            <div className="code-art">
              <div><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-white">developer</span> = {"{"}</div>
              <div><span className="code-muted">02</span> &nbsp; name: <span className="code-green">&quot;Pankaj&quot;</span>,</div>
              <div><span className="code-muted">03</span> &nbsp; focus: <span className="code-green">&quot;Building&quot;</span>,</div>
              <div><span className="code-muted">04</span> &nbsp; stack: [</div>
              <div><span className="code-muted">05</span> &nbsp;&nbsp; <span className="code-blue">&quot;React&quot;</span>, <span className="code-blue">&quot;TypeScript&quot;</span>,</div>
              <div><span className="code-muted">06</span> &nbsp;&nbsp; <span className="code-blue">&quot;Python&quot;</span>, <span className="code-blue">&quot;AI&quot;</span></div>
              <div><span className="code-muted">07</span> &nbsp; ],</div>
              <div><span className="code-muted">08</span> &nbsp; mindset: <span className="code-green">&quot;Always learning&quot;</span></div>
              <div><span className="code-muted">09</span> {"}"};</div>
            </div>
            <div className="card-footer"><span><span className="tiny-green-dot" /> Available for collaboration</span><span className="mono-label">BUILD / SHIP / IMPROVE</span></div>
          </div>
          <div className="floating-chip chip-react"><span className="chip-icon">⚛</span> React</div>
          <div className="floating-chip chip-ts"><span className="chip-icon">TS</span> TypeScript</div>
          <div className="floating-chip chip-ai"><Sparkles size={14} /> AI integrations</div>
          <div className="hero-art-caption">Thoughtful engineering.<br /><span>Useful outcomes.</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <section className="intro-strip">
        <div className="section-wrap strip-inner">
          <span className="strip-label">WHAT I BRING</span>
          <div className="strip-item"><Code2 size={17} /> Frontend craft</div>
          <div className="strip-item"><Layers3 size={17} /> Full-stack thinking</div>
          <div className="strip-item"><BrainCircuit size={17} /> AI experiences</div>
          <div className="strip-item"><MonitorSmartphone size={17} /> Product mindset</div>
        </div>
      </section>

      <section className="section-wrap section-block" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Engineer by craft. Problem-solver by nature." />
        <div className="about-grid">
          <div className="about-lead"><p>I enjoy turning complex requirements into <span>clear, reliable, and intuitive</span> digital experiences.</p></div>
          <div className="about-copy">
            <p>I&apos;m a Software Engineer with over five years of experience building scalable web applications, specializing in frontend engineering and the React ecosystem.</p>
            <p>My work spans modern UI architecture, reusable components, API integrations, and full-stack feature development with Python and Flask. I also work on AI-powered product experiences, connecting conversational interfaces with backend services.</p>
            <p>I value thoughtful engineering, maintainable code, collaboration, and taking features from an idea through delivery.</p>
            <a className="text-link" href="#experience">Explore my experience <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionHeading eyebrow="MY TOOLKIT" title="The tools behind the work." detail="A practical mix of frontend depth, backend experience, and modern AI tooling." />
        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = group.icon;
            return <motion.div className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .07 }}>
              <div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><span className="skill-index">0{index + 1}</span></div>
              <h3>{group.title}</h3>
              <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </motion.div>;
          })}
        </div>
      </section>

      <section className="section-wrap section-block" id="work">
        <SectionHeading eyebrow="SELECTED WORK" title="A few things I&apos;ve helped build." detail="A selection of products and features from my professional experience. Some work is proprietary, so the descriptions focus on my contributions." />
        <div className="projects-list">
          {projects.map((project, index) => <motion.article className="project-row" key={project.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .5, delay: index * .04 }}>
            <div className={`project-visual ${project.className}`}>
              <span className="project-number">{project.number} / 07</span>
              <div className="project-monogram">{project.mark}</div>
              <div className="project-visual-bottom"><span>PRODUCT / ENGINEERING</span><ArrowUpRight size={17} /></div>
            </div>
            <div className="project-info">
              <span className="project-type">{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <p className="project-contribution"><strong>My contribution:</strong> {project.contribution}</p>
              <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              {(project.link || project.videoLink) && <div className="project-links">{project.link && <a className="text-link" href={project.link}>View live project <ExternalLink size={14} /></a>}{project.secondaryLink && <a className="text-link" href={project.secondaryLink}>Touchstone platform <ExternalLink size={14} /></a>}{project.videoLink && <a className="text-link" href={project.videoLink}><Play size={14} /> Watch product video <ExternalLink size={14} /></a>}</div>}
            </div>
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionHeading eyebrow="THE JOURNEY" title="Experience that keeps compounding." detail="A timeline of roles, responsibilities, and the products I&apos;ve contributed to." />
        <div className="experience-layout">
          <div className="experience-aside"><span className="experience-big">05<span>+</span></span><p>Years of building<br />and learning.</p><div className="aside-rule" /><span className="aside-note">From frontend foundations to full-stack and AI-powered products.</span></div>
          <div className="timeline">
            {experience.map((job, index) => <motion.div className="timeline-item" key={job.company} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .06 }}>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-content">
                <div className="timeline-top"><span className="timeline-period">{job.period}</span><span className="timeline-location">{job.location}</span></div>
                <h3>{job.role}</h3><h4>{job.company}</h4>
                <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
            </motion.div>)}
          </div>
        </div>
      </section>

      <section className="section-wrap section-block credentials">
        <div className="credentials-heading"><SectionHeading eyebrow="LEARNING NEVER STOPS" title="Education & certifications." /></div>
        <div className="credential-grid">
          <div className="education-card"><span className="credential-icon"><BriefcaseBusiness size={18} /></span><span className="credential-label">EDUCATION</span><h3>B.Tech, Computer Science & Engineering</h3><p>Lovely Professional University</p><span className="credential-date">2016 — 2020 · Punjab, India</span></div>
          <div className="cert-list"><span className="credential-label">CERTIFICATIONS</span>{certifications.map((cert, index) => <div className="cert-item" key={cert}><span className="cert-count">0{index + 1}</span><p>{cert}</p><Check size={15} /></div>)}</div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-glow" />
        <div className="section-wrap contact-inner">
          <span className="eyebrow"><span className="eyebrow-dot" /> HAVE A GOOD CHALLENGE?</span>
          <h2>Let&apos;s build something<br /><span className="gradient-text">meaningful.</span></h2>
          <p>I&apos;m interested in opportunities where I can contribute to thoughtful products, solve meaningful engineering problems, and keep growing with a strong team.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:pankaj10664@gmail.com?subject=Let's%20connect">Say hello <Send size={16} /></a>
            <button className="button button-outline" onClick={copyEmail}>{copied ? <Check size={16} /> : <Mail size={16} />}{copied ? "Email copied" : "Copy email"}</button>
          </div>
          <div className="contact-details">
            <a href="mailto:pankaj10664@gmail.com"><Mail size={16} /> pankaj10664@gmail.com</a>
            <a href="tel:+919056735505"><Phone size={16} /> +91 90567 35505</a>
            <a href="https://www.linkedin.com/in/pankaj10664/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            <a href="https://github.com/pankaj10664" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <a href="https://www.hackerrank.com/profile/pankaj10664" target="_blank" rel="noreferrer"><Code2 size={16} /> HackerRank</a>
            <span><span className="tiny-green-dot" /> Based in India</span>
          </div>
        </div>
      </section>

      {activePreview && <div className="preview-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActivePreview(null); }}>
        <motion.section className="preview-modal" role="dialog" aria-modal="true" aria-label={`${activePreview.title} preview`} initial={{ opacity: 0, y: 22, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }} transition={{ duration: .24, ease: "easeOut" }}>
          <div className="preview-toolbar"><div><span className="preview-live-dot" /><div><strong>{activePreview.title}</strong><small>In-app preview</small></div></div><div className="preview-controls"><a href={activePreview.url} target="_blank" rel="noreferrer" aria-label="Open in new tab"><Maximize2 size={16} /></a><button onClick={() => setActivePreview(null)} aria-label="Close preview"><X size={18} /></button></div></div>
          <iframe key={activePreview.url} src={activePreview.url} title={activePreview.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          <div className="preview-footnote">Some websites restrict iframe embedding. If a page does not load, use the open-in-new-tab control.</div>
        </motion.section>
      </div>}
      <footer className="site-footer section-wrap">
        <a className="brand" href="#top"><span className="brand-mark">P</span><span>Pankaj<span className="brand-period">.</span></span></a>
        <span>Designed & built with care by Pankaj Kumar.</span>
        <a href="#top" className="back-top">Back to top ↑</a>
      </footer>
    </main>
  );
}

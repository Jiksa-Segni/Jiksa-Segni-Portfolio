import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { createRoot } from "react-dom/client";
import {
  Menu,
  X,
  Code2,
  BriefcaseBusiness,
  Mail,
  MapPin,
  ArrowUpRight,
  Cpu,
  Network,
  Wrench,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Atom,
  Server,
  Braces,
  FileCode2,
  Palette,
  Monitor,
  Layers,
  GitBranch,
  Database,
  Send,
} from "lucide-react";
import "./styles.css";

const socials = {
  github: "https://github.com/jiksa-segni",
  linkedin: "https://linkedin.com/in/jiksa-segni-6a1a9a30a",
  telegram: "https://t.me/N_i_rgb_ye",
  email: "mailto:jiksasegni21@gmail.com",
};
const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Services"],
  ["projects", "Projects"],
  ["experience", "Experience"],
];

const skills = [
  {
    icon: Code2,
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    icon: Server,
    title: "Backend",
    items: ["Node.js", "Express.js", "Python"],
  },
  {
    icon: GitBranch,
    title: "Tools",
    items: ["Git", "GitHub"],
  },
  {
    icon: Cpu,
    title: "Currently Learning",
    items: ["TypeScript"],
  },
];

const technologyIcons = {
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Braces,
  React: Atom,
  "Next.js": Layers,
  "Node.js": Server,
  "Express.js": Network,
  Python: Code2,
  Git: GitBranch,
  GitHub: GitBranch,
  TypeScript: Braces,
};

const technologyColors = {
  HTML: "#e34f26",
  CSS: "#1572b6",
  JavaScript: "#f7df1e",
  React: "#61dafb",
  "Next.js": "#f5f5f5",
  "Node.js": "#83cd29",
  "Express.js": "#e5e7eb",
  Python: "#3776ab",
  Git: "#f05032",
  GitHub: "#f05032",
  TypeScript: "#3178c6",
};

const projects = [
  {
    title: "Personal Portfolio",
    type: "Portfolio Website",
    image: "/images/personal-portfolio.jpg",
    desc: "A responsive React portfolio that presents my engineering background, full-stack skills, selected work and professional experience.",
    features: [
      "Responsive portfolio layout",
      "Project and skills showcase",
      "Experience and education timeline",
      "Accessible EmailJS contact form",
    ],
    stack: ["React", "JavaScript", "CSS", "EmailJS"],
    links: {
      live: "https://jiksa-segni-dev-portfolio-lfnambl0m-jiksa-segni.vercel.app/",
      github: "https://github.com/Jiksa-Segni/Jiksa-Segni-Portfolio",
    },
  },
  {
    title: "Addis Eats",
    type: "Restaurant Platform",
    image: "/images/addis-eats.png",
    desc: "A full-stack restaurant platform for discovering Addis Eats menus, managing orders and supporting customer and administration workflows.",
    features: [
      "Menu and category filtering",
      "Dish details and cart management",
      "Checkout and form validation",
      "Authentication and protected flows",
      "Admin restaurant operations",
    ],
    stack: ["React", "Node.js", "Express.js"],
    links: {
      live: "http://addis-eats-restaurant2.vercel.app/",
    },
  },
  {
    title: "Enllite for All",
    type: "E-Learning Platform",
    image: "/images/enllite-for-all.svg",
    desc: "A responsive e-learning interface developed during a front-end internship, with role-aware views for students, instructors, administrators and parents.",
    features: [
      "Responsive front-end components",
      "Student, Instructor, Admin and Parent roles",
      "React-based interface development",
    ],
    stack: ["React", "HTML", "CSS"],
    links: false,
  },
  {
    title: "Fingerprint-Based Voting System",
    type: "Final Year Project",
    image: "/images/fingerprint-voting.svg",
    desc: "An AI- and biometrics-focused university project that connects fingerprint authentication hardware with a React interface and Laravel backend.",
    features: [
      "Fingerprint verification",
      "Role-based access",
      "Biometric authentication",
      "Hardware and software integration",
    ],
    stack: ["React", "Laravel", "Arduino"],
    links: false,
  },
];

const certificates = [
  "Computer Hardware and Software Maintenance — Arba Minch University",
  "Programming Fundamentals & Data Analysis — Udacity",
  "Dereja Academy Accelerator Program — Employability & Job Readiness",
  "Entrepreneurial Attitude & Competency Program — Arba Minch University",
];

function App() {
  const [open, setOpen] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("idle");
  const [formMessage, setFormMessage] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const pointerRef = useRef({ x: 50, y: 50 });
  const close = () => setOpen(false);

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
    setFormErrors((previous) => ({ ...previous, [name]: "" }));
    if (formStatus === "success" || formStatus === "error") {
      setFormStatus("idle");
      setFormMessage("");
    }
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    const cleanedData = {
      from_name: formData.from_name.trim(),
      from_email: formData.from_email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };
    const errors = {};

    if (cleanedData.from_name.length < 2) {
      errors.from_name = "Please enter at least 2 characters.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedData.from_email)) {
      errors.from_email = "Please enter a valid email address.";
    }
    if (cleanedData.subject.length < 3) {
      errors.subject = "Please enter a subject with at least 3 characters.";
    }
    if (cleanedData.message.length < 10) {
      errors.message = "Please enter a message with at least 10 characters.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setFormStatus("error");
      setFormMessage("Please correct the highlighted fields.");
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormStatus("error");
      setFormMessage("Email service is not configured. Please use the email link instead.");
      return;
    }

    setFormStatus("sending");
    setFormMessage("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          ...cleanedData,
          reply_to: cleanedData.from_email,
        },
        { publicKey },
      );

      setFormStatus("success");
      setFormMessage("Your message has been sent successfully!");
      setFormErrors({});
      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      const errorStatus = error?.status ?? "network";
      const errorDetails = error?.text || error?.message || String(error);
      console.error("EmailJS error:", {
        status: errorStatus,
        text: error?.text,
        message: error?.message,
      });
      setFormStatus("error");
      setFormMessage(
        import.meta.env.DEV
          ? `EmailJS error (${errorStatus}): ${errorDetails}`
          : "Sorry, your message could not be sent. Please try again.",
      );
    }
  };

  useEffect(() => {
    const handlePointerMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      pointerRef.current = { x, y };
    };

    let frameId;
    const tick = () => {
      setPointer((current) => {
        const target = pointerRef.current;
        const dx = (target.x - current.x) * 0.11;
        const dy = (target.y - current.y) * 0.11;
        return { x: current.x + dx, y: current.y + dy };
      });
      frameId = requestAnimationFrame(tick);
    };

    const sections = [...document.querySelectorAll("main section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { threshold: [0.25, 0.45, 0.7], rootMargin: "-10% 0px -15% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    frameId = requestAnimationFrame(tick);
    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      className="app"
      style={{ "--pointer-x": `${pointer.x}%`, "--pointer-y": `${pointer.y}%` }}
    >
      <header className="nav">
        <a href="#home" className="logo" onClick={close}>
          <span className="logo-mark">J</span>
          <span className="logo-name">
            JIKSA <b>SEGNI</b>
          </span>
        </a>
        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={open ? "links open" : "links"}
          aria-label="Main navigation"
        >
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={close}
              className={activeSection === id ? "active" : ""}
            >
              {label}
            </a>
          ))}
          <a href="#contact" className="hire mobile-hire" onClick={close}>
            Contact Me <ArrowUpRight size={14} />
          </a>
        </nav>
        <a href="#contact" className="hire header-hire">
          Let's talk <ArrowUpRight size={14} />
        </a>
      </header>

      <main>
        <section
          id="home"
          className={`hero ${activeSection === "home" ? "active" : ""}`}
        >
          <div className="hero-photo" aria-hidden="true">
            <img src="/profile.jpg" alt="" />
          </div>
          <div className="hero-content">
            <div className="hero-intro">
              <p className="hero-kicker">HI THERE!</p>
              <h1>
                I am <span>Jiksa</span>
                <br />
                Segni<span className="hero-caret">|</span>
              </h1>
              <p className="hero-role">
                Full-Stack Developer | AI &amp; Data Science Enthusiast
              </p>
              <p className="hero-summary">
                I am an Electrical and Computer Engineering graduate who builds
                responsive, full-stack web applications and explores practical
                solutions in AI and Data Science.
              </p>
              <div className="hero-actions">
                <a className="hero-button" href="#contact">
                  Hire Me <ArrowUpRight size={16} />
                </a>
                <a className="hero-button hero-button-secondary" href="#projects">
                  View Projects <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="hero-photo-note">
              <span className="hero-photo-ring">
                <i></i>
              </span>
              <span>DESIGN · DEVELOPMENT · ENGINEERING</span>
            </div>
          </div>
          <div className="hero-bottom">
            <a href={socials.email}>
              <strong>Email</strong>
              <span>jiksasegni21@gmail.com</span>
            </a>
            <div>
              <strong>Focus</strong>
              <span>Software Development</span>
            </div>
            <div>
              <strong>Location</strong>
              <span>Addis Ababa, Ethiopia</span>
            </div>
            <a className="hero-scroll" href="#about">
              SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section
          id="about"
          className={`section about ${activeSection === "about" ? "active" : ""}`}
        >
          <div className="about-profile">
            <div className="about-photo">
              <img src="/profile.jpg" alt="Portrait of Jiksa Segni" />
              <span className="about-photo-caption">
                JIKSA SEGNI · SOFTWARE DEVELOPER
              </span>
            </div>
            <div className="about-details">
              <span className="about-eyebrow">WHO AM I?</span>
              <h2>
                I'm Jiksa Segni, a Software Developer
                <br className="desktop-break" /> and Computer Engineer.
              </h2>
              <p>
                I am an Electrical and Computer Engineering graduate from Arba
                Minch University, with a strong foundation in software
                development and problem solving.
              </p>
              <p>
                I develop responsive, full-stack applications using React,
                JavaScript, Node.js and Python, and I am actively expanding my
                skills in AI, Machine Learning and Data Science.
              </p>
              <div className="about-facts">
                <div>
                  <strong>Name:</strong>
                  <span>Jiksa Segni</span>
                </div>
                <div>
                  <strong>From:</strong>
                  <span>Addis Ababa, Ethiopia</span>
                </div>
                <div>
                  <strong>Degree:</strong>
                  <span>Electrical & Computer Engineering</span>
                </div>
                <div>
                  <strong>Email:</strong>
                  <a href={socials.email}>jiksasegni21@gmail.com</a>
                </div>
              </div>
              <a
                className="hero-button cv-button"
                href="/Jiksa_Segni_Software_CV.pdf"
                download
              >
                Download CV <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section
          id="skills"
          className={`section skills ${activeSection === "skills" ? "active" : ""}`}
        >
          <div className="section-head">
            <span>02 / SERVICES</span>
            <h2>
              My <em>Services.</em>
            </h2>
            <p>
              Practical development and engineering skills to take ideas from
              concept to a working digital product.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map(({ icon: Icon, title, items }) => (
              <article className="skill" key={title}>
                <Icon className="skill-icon" />
                <h3>{title}</h3>
                <div>
                  {items.map((x) => {
                    const TechIcon = technologyIcons[x] || Code2;
                    return (
                      <span className="technology-chip" key={x}>
                        <TechIcon
                          aria-hidden="true"
                          style={{
                            "--tech-color": technologyColors[x] || "#43d3a5",
                          }}
                        />
                        {x}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className={`section projects ${activeSection === "projects" ? "active" : ""}`}
        >
          <div className="section-head">
            <span>03 / MY PROJECTS</span>
            <h2>
              Things I've <em>built.</em>
            </h2>
            <p>
              Selected work across full-stack development, including Addis Eats,
              e-learning, and AI-oriented biometric system projects.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((p, i) => (
              <article className="project" key={p.title}>
                <div className="project-top">
                  <span>0{i + 1}</span>
                  <span>{p.type}</span>
                </div>
                <div className="project-preview">
                  <img
                    src={p.image}
                    alt={`${p.title} project preview`}
                    loading="lazy"
                  />
                  <span className="preview-label">PROJECT PREVIEW</span>
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul>
                    {p.features.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {p.stack.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    {p.links ? (
                      <>
                        {p.links.live && (
                          <a href={p.links.live} target="_blank" rel="noreferrer">
                            Live Demo <ExternalLink size={13} />
                          </a>
                        )}
                        {p.links.github && (
                          <a href={p.links.github} target="_blank" rel="noreferrer">
                            GitHub <Code2 size={13} />
                          </a>
                        )}
                      </>
                    ) : (
                      <span className="private">
                        Project details available on request
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className={`section experience ${activeSection === "experience" ? "active" : ""}`}
        >
          <div className="section-head">
            <span>04 / EXPERIENCE</span>
            <h2>
              Where I've <em>grown.</em>
            </h2>
          </div>
          <div className="timeline">
            <article>
              <div className="date">07/2026 — PRESENT</div>
              <div className="dot"></div>
              <div className="timeline-card">
                <span>INTERNSHIP</span>
                <h3>Intern</h3>
                <h4>IBT College of Canada, Full Stack Developer</h4>
                <p>
                  Currently completing an internship at IBT College of Canada.
                </p>
              </div>
            </article>
            <article>
              <div className="date">07/2024 — 10/2024</div>
              <div className="dot"></div>
              <div className="timeline-card">
                <span>INTERNSHIP</span>
                <h3>Front-End Developer</h3>
                <h4>Everlink Digital Technologies PLC · Addis Ababa</h4>
                <p>
                  Designed and implemented responsive front-end components using
                  React.js, HTML and CSS. Contributed to the Enllite for All
                  e-learning platform supporting Students, Instructors, Admins
                  and Parents.
                </p>
                <div className="chips">
                  <span>React.js</span>
                  <span>HTML</span>
                  <span>CSS</span>
                </div>
              </div>
            </article>
            <article>
              <div className="date">2021 — 2025</div>
              <div className="dot"></div>
              <div className="timeline-card">
                <span>ACADEMIC</span>
                <h3>BSc Electrical & Computer Engineering</h3>
                <h4>Arba Minch University</h4>
                <p>
                  Graduated with 78% and received Academic Excellence
                  recognition. Built software and engineering projects across
                  the program.
                </p>
              </div>
            </article>
            <article>
              <div className="date">SAM-UP</div>
              <div className="dot"></div>
              <div className="timeline-card">
                <span>ACADEMIC SUPPORT</span>
                <h3>Student Tutor</h3>
                <h4>Arba Minch University</h4>
                <p>
                  Provided academic support and peer learning assistance to a
                  group of university students through the SAM-UP program.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          id="education"
          className={`section education ${activeSection === "education" ? "active" : ""}`}
        >
          <div className="section-head">
            <span>05 / EDUCATION & CERTIFICATES</span>
            <h2>
              Always <em>learning.</em>
            </h2>
          </div>
          <div className="edu-grid">
            <div className="edu-main">
              <GraduationCap />
              <small>2021 — 2025</small>
              <h3>BSc Electrical and Computer Engineering</h3>
              <p>Arba Minch University · Computer Engineering specialization</p>
              <strong>78% · Academic Excellence</strong>
            </div>
            <div className="certs">
              {certificates.map((c, i) => (
                <div className="cert" key={c}>
                  <span>0{i + 1}</span>
                  <p>{c}</p>
                  <ChevronDown size={14} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className={`section contact ${activeSection === "contact" ? "active" : ""}`}
        >
          <div className="contact-box">
            <div className="contact-copy">
              <span className="contact-eyebrow">LET'S CONNECT</span>
              <h2>
                Have a project or opportunity?
                <br />
                <em>Let's make it happen.</em>
              </h2>
              <p>
                I'm open to conversations about software development,
                collaboration, and new opportunities. Send me a message
                and let's discuss what we can build together.
              </p>
              <a className="hero-button contact-cta" href={socials.email}>
                Email me <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="contact-form-column">
              <form className="contact-form" onSubmit={handleFormSubmit}>
                <h3>Send Me a Message</h3>
                <p>I'd love to hear from you. Fill out the form below.</p>

                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="from_name"
                    placeholder="Enter your name"
                    value={formData.from_name}
                    onChange={handleFormChange}
                    aria-invalid={Boolean(formErrors.from_name)}
                    aria-describedby="contact-name-error"
                    required
                  />
                  {formErrors.from_name && (
                    <small className="field-error" id="contact-name-error">
                      {formErrors.from_name}
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="from_email"
                    placeholder="Enter your email"
                    value={formData.from_email}
                    onChange={handleFormChange}
                    aria-invalid={Boolean(formErrors.from_email)}
                    aria-describedby="contact-email-error"
                    required
                  />
                  {formErrors.from_email && (
                    <small className="field-error" id="contact-email-error">
                      {formErrors.from_email}
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="What is this about?"
                    value={formData.subject}
                    onChange={handleFormChange}
                    aria-invalid={Boolean(formErrors.subject)}
                    aria-describedby="contact-subject-error"
                    required
                  />
                  {formErrors.subject && (
                    <small className="field-error" id="contact-subject-error">
                      {formErrors.subject}
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message here..."
                    rows="5"
                    value={formData.message}
                    onChange={handleFormChange}
                    aria-invalid={Boolean(formErrors.message)}
                    aria-describedby="contact-message-error"
                    required
                  />
                  {formErrors.message && (
                    <small className="field-error" id="contact-message-error">
                      {formErrors.message}
                    </small>
                  )}
                </div>

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={formStatus === "sending"}
                >
                  {formStatus === "sending" ? "Sending..." : "Send Message"}
                  <Send size={16} />
                </button>

                {formMessage && (
                  <p
                    className={`form-feedback ${formStatus}`}
                    role={formStatus === "error" ? "alert" : "status"}
                    aria-live={formStatus === "error" ? "assertive" : "polite"}
                  >
                    {formMessage}
                  </p>
                )}
              </form>

              <div className="contact-details">
                <a className="contact-detail" href={socials.email}>
                  <span className="contact-icon">
                    <Mail size={17} />
                  </span>
                  <span>
                    <strong>Email</strong>
                    <small>jiksasegni21@gmail.com</small>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>

                <a
                  className="contact-detail"
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <BriefcaseBusiness size={17} />
                  </span>
                  <span>
                    <strong>LinkedIn</strong>
                    <small>Connect with Jiksa Segni</small>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>

                <a
                  className="contact-detail"
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <Code2 size={17} />
                  </span>
                  <span>
                    <strong>GitHub</strong>
                    <small>Explore my code and projects</small>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>

                <a
                  className="contact-detail telegram-contact"
                  href={socials.telegram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <Send size={17} />
                  </span>
                  <span>
                    <strong>Telegram</strong>
                    <small>@N_i_rgb_ye</small>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>

                <div className="contact-detail contact-location">
                  <span className="contact-icon">
                    <MapPin size={17} />
                  </span>
                  <span>
                    <strong>Location</strong>
                    <small>Addis Ababa, Ethiopia</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-main">
          <a href="#home" className="logo footer-logo">
            <span className="logo-mark">J</span>
            <span className="logo-name">
              JIKSA <b>SEGNI</b>
            </span>
          </a>
          <p>
            Software Developer &amp; Computer Engineer
            <br />
            Building thoughtful digital experiences.
          </p>
          <a className="footer-email" href={socials.email}>
            jiksasegni21@gmail.com <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Jiksa Segni</span>
          <nav aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#skills">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <span className="footer-location">
            <MapPin size={13} /> Addis Ababa, Ethiopia
          </span>
        </div>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);


import './skill-card-flip.css';
import React, { useEffect, useMemo, useState } from 'react';

import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaBars,
  FaCheck,
  FaCode,
  FaEnvelope,
  FaMapMarkerAlt,
  FaMoon,
  FaSun,
  FaTimes,
  FaWhatsapp,
  FaLayerGroup,
  FaDatabase,
  FaMobileAlt,
  FaCloud,
  FaReact,
  FaNodeJs,
} from 'react-icons/fa';

// ==============================
// PROFILE
// ==============================

const PROFILE = {
  name: 'Julius Aako',
  brand: 'AJ',
  role: 'Full-Stack Developer',
  location: 'Lagos, Nigeria',
  email: 'aakojuliusoluwanifemi@gmail.com',
  whatsapp:
    'https://wa.me/2349019445903?text=Hi%20Julius,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  whatsappNumber: '2349019445903',
  avatar: '/images/CEO.jpeg',
  intro:
    'I design and build digital products that solve real problems — from thoughtful interfaces to powerful applications behind the scenes.',
};

// ==============================
// PROJECTS
// ==============================

const PROJECTS = [
  {
    id: 1,
    title: 'Ujimal Enterprise',
    category: 'E-commerce',
    description:
      'An online solar-products storefront that helps customers explore products and shop with confidence.',
    image: '/images/Ujimal.PNG',
    url: 'https://ecommerce-sage-tau-31.vercel.app/',
    tags: ['E-commerce', 'Online store'],
  },
  {
    id: 2,
    title: 'EDTEK Inventory',
    category: 'Web application',
    description:
      'An inventory-management solution created for EDTEK Interactive.',
    image: '/images/Inventory.PNG',
    url: 'https://edtekstore.vercel.app/',
    tags: ['Inventory', 'Management'],
  },
  {
    id: 3,
    title: 'Auto-Mart',
    category: 'Web application',
    description:
      'An automotive marketplace concept for browsing a range of vehicles and automobile offerings.',
    image: '/images/Auto-Mart.PNG',
    url: 'https://auto-mart-rosy.vercel.app/',
    tags: ['Automotive', 'Marketplace'],
  },
  {
    id: 4,
    title: 'EDTEK Smartboard',
    category: 'E-commerce',
    description:
      'An e-commerce experience for interactive smartboard products, supported by an admin dashboard.',
    image: '/images/Edtek.PNG',
    url: 'https://edteksmartboard.vercel.app/',
    tags: ['E-commerce', 'Admin dashboard'],
  },
  {
    id: 5,
    title: 'Best in Black',
    category: 'Booking & logistics',
    description:
      'A cargo and logistics platform concept with flight-booking functionality and an admin dashboard.',
    image: '/images/BinB.PNG',
    url: 'https://bestinblack.vercel.app/',
    tags: ['Logistics', 'Booking'],
  },
];

// ==============================
// SKILLS
// ==============================

const SKILLS = [
  {
    name: 'Frontend development',
    detail: 'React · Next.js · Tailwind CSS',
    icon: FaReact,
    knowledge:
      'I build responsive, component-based interfaces with a focus on clear navigation, reusable UI and smooth interactions.',
    strengths: [
      'React component architecture',
      'Responsive layouts with Tailwind CSS',
      'State-driven interfaces',
      'Accessible UI patterns',
    ],
  },
  {
    name: 'Backend development',
    detail: 'Node.js · Express · REST APIs',
    icon: FaNodeJs,
    knowledge:
      'I develop application logic and API layers that connect the interface to data, services and business workflows.',
    strengths: [
      'Node.js and Express',
      'REST API design and integration',
      'Authentication and validation',
      'Server-side application logic',
    ],
  },
  {
    name: 'Data & storage',
    detail: 'MongoDB · MySQL · PostgreSQL',
    icon: FaDatabase,
    knowledge:
      'I work with structured and document databases to organise application data and support reliable create, read, update and delete workflows.',
    strengths: [
      'MongoDB document modelling',
      'Relational database fundamentals',
      'CRUD operations and queries',
      'Data relationships and validation',
    ],
  },
  {
    name: 'Mobile development',
    detail: 'React Native · Flutter · Expo',
    icon: FaMobileAlt,
    knowledge:
      'I explore cross-platform mobile development, building mobile experiences around familiar product flows and device-sized interfaces.',
    strengths: [
      'React Native and Expo',
      'Flutter fundamentals',
      'Mobile-first interaction patterns',
      'Reusable cross-platform UI',
    ],
  },
  {
    name: 'Cloud & delivery',
    detail: 'Cloudflare · Vercel · Render · CI/CD',
    icon: FaCloud,
    knowledge:
      'I deploy web applications, configure hosting and manage the steps between local development and a reliable live product. I can work with Cloudflare Pages and Workers alongside platforms such as Vercel and Render.',
    strengths: [
      'Cloudflare Pages deployments',
      'Cloudflare Workers and Wrangler basics',
      'Vercel and Render hosting',
      'Builds, environment variables and releases',
      'Production troubleshooting',
    ],
  },
  {
    name: 'Product engineering',
    detail: 'Dashboards · Integrations · UX',
    icon: FaLayerGroup,
    knowledge:
      'I bring product requirements, user experience and engineering together to deliver useful tools for real business needs.',
    strengths: [
      'Admin and management dashboards',
      'Third-party service integrations',
      'Workflow-focused UX',
      'Maintainable feature development',
    ],
  },
];

// ==============================
// REUSABLE SECTION HEADING
// ==============================

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-heading ${light ? 'section-heading-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

// ==============================
// MAIN APP
// ==============================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';

    try {
      return localStorage.getItem('aj-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [filter, setFilter] = useState('All');
  const [flippedSkill, setFlippedSkill] = useState(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  // ==============================
  // THEME
  // ==============================

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('aj-theme', theme);
    } catch (error) {
      console.warn('Unable to save theme preference:', error);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  // ==============================
  // PROJECT CATEGORIES
  // ==============================

  const categories = useMemo(() => {
    const projectCategories = PROJECTS
      .map((project) => project.category?.trim())
      .filter(Boolean);

    return ['All', ...new Set(projectCategories)];
  }, []);

  // ==============================
  // PROJECT FILTERING
  // ==============================

  const visibleProjects = useMemo(() => {
    if (filter === 'All') {
      return PROJECTS;
    }

    return PROJECTS.filter(
      (project) =>
        project.category?.trim().toLowerCase() ===
        filter.trim().toLowerCase()
    );
  }, [filter]);

  // ==============================
  // SCROLL REVEAL ANIMATION
  // ==============================

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((element) => {
        element.classList.add('is-visible');
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    document.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [visibleProjects]);

  // ==============================
  // NAVIGATION
  // ==============================

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((current) => !current);
  };

  // ==============================
  // CONTACT FORM
  // ==============================

  const updateForm = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const submitMessage = (event) => {
    event.preventDefault();

    const message = `Hello Julius, my name is ${form.name}.
Email: ${form.email}

${form.message}`;

    const whatsappUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  // ==============================
  // RENDER
  // ==============================

  return (
    <div className="site-shell">

      {/* TOP BAR */}

      <div className="topline">
        <span>
          <i /> Available for selected projects
        </span>

        <span className="topline-location">
          <FaMapMarkerAlt /> {PROFILE.location}
        </span>
      </div>

      {/* HEADER */}

      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="AJ home"
        >
          <span className="brand-mark">
            <img
              src="/favicon.png"
              alt="Julius Aako"
              width="40"
              height="40"
            />
          </span>

          <span className="brand-caption">DEV PORTFOLIO</span>
        </a>

        <nav
          className={`main-nav ${menuOpen ? 'nav-open' : ''}`}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Expertise</a>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

          <a
            className="nav-cta"
            href={PROFILE.whatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Let’s talk <FaExternalLinkAlt />
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-button"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              theme === 'dark' ? 'light' : 'dark'
            } theme`}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>

          <button
            type="button"
            className="menu-button"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="hero-kicker reveal">
              <span className="kicker-line" />
              HELLO, I'M JULIUS AAKO
            </div>

            <h1 className="reveal">
              Building digital
              <br />
              <span>experiences</span>
              <br />
              that move ideas.
            </h1>

            <p className="hero-intro reveal">
              {PROFILE.intro}
            </p>

            <div className="hero-actions reveal">
              <a className="button button-primary" href="#work">
                Explore my work <FaArrowRight />
              </a>

              <a
                className="button button-text"
                href={`mailto:${PROFILE.email}`}
              >
                Get in touch <FaExternalLinkAlt />
              </a>
            </div>

            <div className="hero-meta reveal">
              <div className="meta-avatars">
                <span>R</span>
                <span>U</span>
                <span>AJ</span>
              </div>

              <p>
                <strong>Thoughtful code.</strong>
                <br />
                Real-world solutions.
              </p>

              <span className="meta-divider" />

              <span className="meta-role">{PROFILE.role}</span>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="portrait-frame">
              <img
                src={PROFILE.avatar}
                alt="Julius Aako, full-stack developer"
                fetchPriority="high"
              />
            </div>

            <div className="portrait-label">
              <span className="label-dot" />
              <div>
                <strong>{PROFILE.name}</strong>
                <small>Developer & problem solver</small>
              </div>
            </div>

            <div className="floating-card card-code">
              <span className="floating-icon">
                <FaCode />
              </span>
              <div>
                <strong>Clean code</strong>
                <small>Built to scale</small>
              </div>
            </div>

            <div className="floating-card card-location">
              <FaMapMarkerAlt />
              <span>Lagos, NG</span>
            </div>

            <span className="visual-index">01 / THE INTRODUCTION</span>
          </div>

          <a className="scroll-cue" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        {/* ABOUT SECTION */}

        <section className="about-section section-wrap" id="about">
          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title={
              <>
                Curious mind.
                <br />
                <span>Purposeful builder.</span>
              </>
            }
          />

          <div className="about-grid">
            <div className="about-story reveal">
              <p className="lead-copy">
                I’m a developer who enjoys turning complex ideas into useful,
                easy-to-use digital products.
              </p>

              <p>
                I work across the stack, bringing together thoughtful
                interface design, reliable application logic and practical
                problem-solving. I care about the details users notice — and
                the engineering quality they don't have to think about.
              </p>

              <p>
                From e-commerce experiences to management dashboards and
                booking platforms, I enjoy building tools that make everyday
                work simpler.
              </p>

              <a className="inline-link" href={`mailto:${PROFILE.email}`}>
                Have a project in mind? Let’s connect <FaExternalLinkAlt />
              </a>
            </div>

            <div className="about-facts reveal">
              <div className="fact-item">
                <span>01</span>
                <div>
                  <strong>End-to-end thinking</strong>
                  <p>From first concept to deployment and iteration.</p>
                </div>
              </div>

              <div className="fact-item">
                <span>02</span>
                <div>
                  <strong>User-first approach</strong>
                  <p>
                    Clear interfaces, responsive layouts and accessible
                    experiences.
                  </p>
                </div>
              </div>

              <div className="fact-item">
                <span>03</span>
                <div>
                  <strong>Practical execution</strong>
                  <p>Maintainable solutions built around real needs.</p>
                </div>
              </div>

              <div className="fact-footer">
                <span>
                  <FaMapMarkerAlt /> {PROFILE.location}
                </span>
                <span>
                  <i /> Open to opportunities
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISE SECTION */}

        <section className="expertise-section" id="services">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="WHAT I BRING TO THE TABLE"
              title={
                <>
                  A versatile toolkit
                  <br />
                  <span>for ambitious ideas.</span>
                </>
              }
              copy="The right tools for the problem — with a focus on performance, maintainability and a polished user experience."
            />

            <div className="aj-skills-grid">
              {SKILLS.map((skill, index) => {
                const Icon = skill.icon;
                const isFlipped = flippedSkill === skill.name;

                return (
                  <button
                    type="button"
                    key={skill.name}
                    className={`aj-skill-card ${
                      isFlipped ? 'is-flipped' : ''
                    }`}
                    onClick={() =>
                      setFlippedSkill((current) =>
                        current === skill.name ? null : skill.name
                      )
                    }
                    aria-pressed={isFlipped}
                    aria-label={`${
                      isFlipped
                        ? 'Show overview of'
                        : 'Show knowledge about'
                    } ${skill.name}`}
                  >
                    <span className="aj-skill-card-inner">

                      {/* FRONT FACE */}

                      <span className="aj-skill-face aj-skill-front">
                        <span className="aj-skill-top">
                          <span className="aj-skill-icon">
                            <Icon />
                          </span>

                          <span className="aj-skill-number">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </span>

                        <span className="aj-skill-title">
                          {skill.name}
                        </span>

                        <span className="aj-skill-summary">
                          {skill.detail}
                        </span>

                        <span className="aj-skill-hint">
                          CLICK TO EXPLORE <FaArrowRight />
                        </span>
                      </span>

                      {/* BACK FACE */}

                      <span className="aj-skill-face aj-skill-back">
                        <span className="aj-skill-back-heading">
                          <Icon />
                          <span>WHAT I KNOW</span>

                          <span className="aj-skill-number">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </span>

                        <span className="aj-skill-title">
                          {skill.name}
                        </span>

                        <span className="aj-skill-knowledge">
                          {skill.knowledge}
                        </span>

                        <span className="aj-skill-strengths">
                          {skill.strengths.map((strength) => (
                            <span key={strength}>
                              <FaCheck /> {strength}
                            </span>
                          ))}
                        </span>

                        <span className="aj-skill-hint">
                          CLICK TO GO BACK <FaArrowRight />
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section className="work-section section-wrap" id="work">
          <div className="work-heading">
            <SectionHeading
              eyebrow="A SELECTION OF MY WORK"
              title={
                <>
                  Made with intent.
                  <br />
                  <span>Built to be useful.</span>
                </>
              }
              copy="A few projects across commerce, business tools and digital services."
            />

            <div className="project-count">
              <strong>{String(PROJECTS.length).padStart(2, '0')}</strong>
              <span>
                FEATURED
                <br />
                PROJECTS
              </span>
            </div>
          </div>

          {/* PROJECT FILTERS */}

          <div className="project-filters" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={filter === category ? 'filter-active' : ''}
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PROJECT GRID */}

          <div className="projects-grid" aria-live="polite">
            {visibleProjects.length > 0 ? (
              visibleProjects.map((project, index) => (
                <article
                  className="project-card reveal"
                  key={project.id}
                >
                  <a
                    className="project-image"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} website preview`}
                      loading="lazy"
                    />

                    <span className="project-open">
                      <FaExternalLinkAlt />
                    </span>

                    <span className="project-index">
                      {String(project.id).padStart(2, '0')}
                    </span>
                  </a>

                  <div className="project-info">
                    <div>
                      <span className="project-category">
                        {project.category}
                      </span>

                      <h3>{project.title}</h3>

                      <p>{project.description}</p>

                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>

                    <a
                      className="project-link"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </article>
              ))
            ) : (
              <p className="no-projects">
                No projects found in this category.
              </p>
            )}
          </div>

          <div className="work-note">
            <span>
              <FaCheck /> Selected work from my development journey
            </span>
            <span>More projects coming soon</span>
          </div>
        </section>

        {/* CONTACT SECTION */}

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy reveal">
              <span className="eyebrow">HAVE SOMETHING IN MIND?</span>

              <h2>
                Let’s make
                <br />
                <span>it happen.</span>
              </h2>

              <p>
                Have an idea, a challenge to solve or a team that needs an
                extra pair of hands? I’d love to hear about it.
              </p>

              <a
                className="contact-email"
                href={`mailto:${PROFILE.email}`}
              >
                {PROFILE.email} <FaExternalLinkAlt />
              </a>
            </div>

            <form
              className="contact-form reveal"
              onSubmit={submitMessage}
            >
              <div className="form-heading">
                <span>START A CONVERSATION</span>
                <p>Tell me a little about what you’re working on.</p>
              </div>

              <label>
                Your name
                <input
                  required
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) =>
                    updateForm('name', event.target.value)
                  }
                  placeholder="How should I address you?"
                />
              </label>

              <label>
                Email address
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    updateForm('email', event.target.value)
                  }
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Project details
                <textarea
                  required
                  rows="4"
                  value={form.message}
                  onChange={(event) =>
                    updateForm('message', event.target.value)
                  }
                  placeholder="A few details about your idea..."
                />
              </label>

              <button
                className="button button-primary form-submit"
                type="submit"
              >
                Send message via WhatsApp <FaExternalLinkAlt />
              </button>

              <small className="form-note">
                This opens WhatsApp with your message ready to send.
              </small>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">
              <img
                src="/favicon.png"
                alt="Julius Aako"
                width="40"
                height="40"
              />
            </span>

            <span className="brand-caption">DEV PORTFOLIO</span>
          </a>

          <p>
            Thoughtful digital experiences,
            <br />
            built one line at a time.
          </p>

          <div className="footer-links">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Julius"
            >
              <FaEnvelope />
            </a>

            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Julius"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className="section-wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} Julius Aako. All rights reserved.
          </span>

          <a href="#home">Back to top ↑</a>

          <span>Designed & built with care.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

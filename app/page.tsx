const projects = [
  {
    number: "01",
    name: "December Shopping Hub",
    type: "Digital marketplace",
    status: "LIVE",
    description:
      "A seasonal marketplace concept connecting shoppers, vendors, and experiences in Port Harcourt."
  },
  {
    number: "02",
    name: "LandLink",
    type: "Real estate technology",
    status: "IN DEVELOPMENT",
    description:
      "A property discovery platform concept designed to make real estate search more transparent."
  },
  {
    number: "03",
    name: "Hilltop Prime",
    type: "Education platform",
    status: "IN DEVELOPMENT",
    description:
      "A modern digital experience for a school, bringing its public website and portal together."
  }
];

export default function Home() {
  return (
    <main>
      <nav className="site-nav">
        <a className="wordmark" href="#" aria-label="Victor Nyama home">
          VN<span>.</span>
        </a>
        <span className="nav-note">INDEPENDENT CREATIVE TECHNOLOGIST</span>
        <a className="menu-link" href="#contact">
          LET&apos;S TALK <span>↗</span>
        </a>
      </nav>

      <section className="hero section-wrap">
        <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
        <h1>
          I make
          <br />
          <em>digital</em> things
          <br />
          mean more.
        </h1>
        <div className="hero-bottom">
          <p className="hero-copy">
            I&apos;m Victor Nyama — a creative mind exploring the intersection of
            technology, design, and business to build useful digital experiences.
          </p>
          <a className="round-link" href="#work" aria-label="Explore selected work">↓</a>
        </div>
        <div className="hero-index">PORT HARCOURT, NIGERIA <span>© 2026</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
        <div>
          <h2>
            Curious by nature.
            <br />
            <span>Driven to create.</span>
          </h2>
          <p className="body-copy">
            I bring ideas to life through code, visual design, and experimentation.
            My work is driven by curiosity, a love for solving problems, and the
            belief that technology should feel as thoughtful as it is functional.
          </p>
        </div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-heading">
          <p className="eyebrow">02 / SELECTED WORK</p>
          <span className="muted">A selection of things I&apos;m building.</span>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className="project-main">
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
              </div>
              <span className="project-status">{project.status}</span>
              <span className="project-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <p className="eyebrow">03 / HAVE SOMETHING IN MIND?</p>
        <h2>Let&apos;s make<br /><em>it matter.</em></h2>
        <a className="contact-link" href="mailto:hello@victornyama.com">
          START A CONVERSATION <span>↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <span>VICTOR NYAMA © 2026</span>
        <span>BUILT WITH CURIOSITY.</span>
        <a href="#">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

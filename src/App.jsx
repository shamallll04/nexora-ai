import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="logo">
          NEXORA<span>AI</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
            Let's Talk ↗
          </a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="badge">
              <span className="status-dot"></span>
              AI SOLUTIONS FOR MODERN BUSINESSES
            </div>

            <h1>
              Automate smarter.
              <br />
              <span>Grow faster.</span>
            </h1>

            <p>
              We build intelligent AI chatbots and automation systems
              that help businesses save time, serve customers and scale
              without unnecessary complexity.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="primary-btn">
                Start a Project ↗
              </a>
              <a href="#services" className="secondary-btn">
                Explore Services
              </a>
            </div>

            <div className="hero-note">
              <span>✦</span> Intelligent solutions. Real business impact.
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow"></div>

            <div className="dashboard-card">
              <div className="card-header">
                <div>
                  <span className="card-label">NEXORA AI</span>
                  <h3>Intelligence Hub</h3>
                </div>
                <span className="live-badge">● LIVE</span>
              </div>

              <div className="ai-orb">
                <div className="orb-inner">AI</div>
              </div>

              <div className="activity">
                <div className="activity-icon">✦</div>
                <div>
                  <strong>AI Assistant Active</strong>
                  <p>Ready to automate workflows</p>
                </div>
                <span className="activity-status">●</span>
              </div>

              <div className="activity">
                <div className="activity-icon">↗</div>
                <div>
                  <strong>Smart Automation</strong>
                  <p>Workflow intelligence enabled</p>
                </div>
                <span className="activity-status">●</span>
              </div>
            </div>

            <div className="floating-tag tag-one">
              <span>✦</span> AI Powered
            </div>

            <div className="floating-tag tag-two">
              <span>↗</span> Work Smarter
            </div>
          </div>
        </section>

        <section className="trust-bar">
          <p>BUILDING INTELLIGENT SOLUTIONS FOR BUSINESSES WORLDWIDE</p>
          <div>
            <span>AI CHATBOTS</span>
            <span>WORKFLOW AUTOMATION</span>
            <span>SMART INTEGRATIONS</span>
            <span>CUSTOM AI SOLUTIONS</span>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE DO</span>
            <h2>
              Technology that works
              <br />
              <span>for your business.</span>
            </h2>
            <p>
              Practical AI solutions designed to eliminate repetitive
              work and improve customer experiences.
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <div className="service-icon">✧</div>
              <span className="service-number">01 / AI CHATBOTS</span>
              <h3>Intelligent AI Assistants</h3>
              <p>
                AI-powered assistants that answer customer questions,
                understand your business and provide support around
                the clock.
              </p>
              <a href="#contact">Explore service ↗</a>
            </article>

            <article className="service-card featured">
              <div className="service-icon">⌘</div>
              <span className="service-number">02 / AUTOMATION</span>
              <h3>Business Automation</h3>
              <p>
                Automate repetitive processes, manage incoming leads
                and connect your business tools into intelligent
                workflows.
              </p>
              <a href="#contact">Explore service ↗</a>
            </article>

            <article className="service-card">
              <div className="service-icon">⌘</div>
              <span className="service-number">03 / INTEGRATION</span>
              <h3>Custom AI Solutions</h3>
              <p>
                Custom-built AI applications and integrations designed
                around your company's specific needs.
              </p>
              <a href="#contact">Explore service ↗</a>
            </article>
          </div>
        </section>

        <section className="about section" id="about">
          <div>
            <span className="eyebrow">WHY NEXORA AI</span>
            <h2>
              Less repetitive work.
              <br />
              <span>More possibilities.</span>
            </h2>
          </div>
          <p>
            Our goal is simple: make powerful AI technology useful
            for everyday businesses. We focus on practical solutions
            that solve real problems, simplify operations and help
            businesses move forward.
          </p>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <span className="eyebrow">OUR WORK</span>
            <h2>
              Built to solve
              <br />
              <span>real problems.</span>
            </h2>
            <p>
              We develop practical AI tools and automation systems
              for modern business challenges.
            </p>
          </div>

          <div className="project-card">
            <div className="project-info">
              <span className="service-number">FEATURED PROJECT</span>
              <h3>DecisionLens AI</h3>
              <p>
                An AI-powered document analysis platform that helps
                users understand agreements, identify potential risks
                and ask questions about their documents.
              </p>
              <span className="project-tag">AI · SaaS · Document Intelligence</span>
            </div>
            <div className="project-visual">
              <div className="document-icon">▤</div>
              <div className="project-line"></div>
              <div className="project-line short"></div>
              <div className="project-result">✦ AI Analysis</div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <span className="eyebrow">LET'S WORK TOGETHER</span>
          <h2>
            Ready to make your
            <br />
            business <span>smarter?</span>
          </h2>
          <p>
            Tell us about your business challenge. Let's explore
            what AI can do for you.
          </p>
          <form
  className="contact-form"
  action="https://formsubmit.co/luxelan33@gmail.com"
  method="POST"
>
  <input
    type="hidden"
    name="_subject"
    value="New Nexora AI Project Enquiry"
  />

  <input
    type="text"
    name="name"
    placeholder="Your name"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Your business email"
    required
  />

  <input
    type="text"
    name="company"
    placeholder="Company name"
  />

  <select name="service" required defaultValue="">
    <option value="" disabled>Select a service</option>
    <option value="AI Chatbot">AI Chatbot</option>
    <option value="Business Automation">Business Automation</option>
    <option value="Custom AI Solutions">Custom AI Solutions</option>
    <option value="Other">Other</option>
  </select>

  <textarea
    name="message"
    placeholder="Tell us about your project..."
    rows="5"
    required
  />

  <button type="submit" className="primary-btn">
    Send Enquiry ↗
  </button>
</form>
        </section>
      </main>

      <footer>
        <a href="#" className="logo">NEXORA<span>AI</span></a>
        <p>Intelligence that moves business forward.</p>
        <span>© {new Date().getFullYear()} Nexora AI. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;
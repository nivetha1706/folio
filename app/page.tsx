"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    // Update the system clock
    function updateClock() {
      const now = new Date()
      const timeStr =
        now.getHours().toString().padStart(2, "0") +
        ":" +
        now.getMinutes().toString().padStart(2, "0") +
        ":" +
        now.getSeconds().toString().padStart(2, "0")
      const statusElement = document.querySelector(".system-status")
      if (statusElement) {
        statusElement.textContent = `UPTIME: ${timeStr} | PODS: ${Math.floor(Math.random() * 10) + 5}`
      }
    }
    updateClock()
    const interval = setInterval(updateClock, 1000)

    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      clearInterval(interval)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      {showScrollTop && (
        <button onClick={scrollToTop} className="scroll-to-top" aria-label="Scroll to top">
          <span className="scroll-arrow">↑</span>
        </button>
      )}

      <header>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <img src="/logo.png" alt="Nivetha Logo" className="logo" style={{ height: "50px", width: "auto" }} />
          <nav className="nav-links">
            <a href="#work">PROJECTS</a>
            <a href="#lab">SKILLS</a>
            <a href="#certs">CERTS</a>
            <a href="#contact">CONTACT</a>
          </nav>
          <div className="system-status">UPTIME: 00:00:00 | PODS: 8</div>
        </div>
      </header>

      <div className="container">
        {/* Hero Section - Updated for DevOps persona */}
        <section className="hero">
          <div className="hero-content">
            <p style={{ color: "var(--accent)", marginBottom: "10px" }}>{"[ DEPLOYING INFRASTRUCTURE... ]"}</p>
            <h1>
              Junior <span>DevOps</span> Engineer
            </h1>
            <p>
              Automating deployments, building CI/CD pipelines, and managing cloud infrastructure. Passionate about
              containers, Kubernetes, and infrastructure as code.
            </p>
            <a href="/nisha_resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-retro">
              VIEW RESUME
            </a>
          </div>
          <div className="window-frame">
            <div className="window-header">
              <span>PROFILE_IMG.JPG</span>
              <div className="window-controls">
                <button className="window-btn" aria-label="Minimize">
                  <span className="minimize-icon"></span>
                </button>
                <button className="window-btn" aria-label="Maximize">
                  <span className="maximize-icon"></span>
                </button>
                <button className="window-btn window-close" aria-label="Close">
                  <span className="close-icon"></span>
                </button>
              </div>
            </div>
            <img src="/images/profile.jpeg" alt="DevOps Engineer Portrait" className="hero-image" />
          </div>
        </section>

        {/* Stats - Updated stats for DevOps context */}
        <div className="stats-bar">
          <div className="stat-item">
            <div className="stat-val">01+</div>
            <div className="stat-label">Years XP</div>
          </div>
          <div className="stat-item">
            <div className="stat-val">50+</div>
            <div className="stat-label">Pipelines Built</div>
          </div>
          <div className="stat-item">
            <div className="stat-val">99.9%</div>
            <div className="stat-label">Uptime Goal</div>
          </div>
          <div className="stat-item">
            <div className="stat-val">15+</div>
            <div className="stat-label">Containers Deployed</div>
          </div>
        </div>

        {/* Portfolio - DevOps projects */}
        <section id="work">
          <h2 className="section-title">Latest Deployments</h2>
          <div className="portfolio-grid">
            {/* Project 1 */}
            <div className="project-card">
              <div className="window-header" style={{ background: "#333", color: "#fff" }}>
                <span>PIPELINE_K8S</span>
                <div className="window-controls">
                  <button className="window-btn" aria-label="Minimize">
                    <span className="minimize-icon"></span>
                  </button>
                  <button className="window-btn" aria-label="Maximize">
                    <span className="maximize-icon"></span>
                  </button>
                  <button className="window-btn window-close" aria-label="Close">
                    <span className="close-icon"></span>
                  </button>
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&q=80"
                alt="Kubernetes Dashboard"
                className="project-img"
              />
              <div className="project-info">
                <span className="project-tag">#KUBERNETES #HELM #ARGOCD</span>
                <h3 className="project-title">K8s Microservices Platform</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Deployed a multi-service application on Kubernetes with Helm charts and ArgoCD for GitOps-based
                  continuous deployment.
                </p>
              </div>
            </div>
            {/* Project 2 */}
            <div className="project-card">
              <div className="window-header" style={{ background: "#333", color: "#fff" }}>
                <span>PIPELINE_CICD</span>
                <div className="window-controls">
                  <button className="window-btn" aria-label="Minimize">
                    <span className="minimize-icon"></span>
                  </button>
                  <button className="window-btn" aria-label="Maximize">
                    <span className="maximize-icon"></span>
                  </button>
                  <button className="window-btn window-close" aria-label="Close">
                    <span className="close-icon"></span>
                  </button>
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&q=80"
                alt="CI/CD Pipeline"
                className="project-img"
              />
              <div className="project-info">
                <span className="project-tag">#GITHUB_ACTIONS #DOCKER #TESTING</span>
                <h3 className="project-title">Automated CI/CD Pipeline</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Built end-to-end CI/CD pipeline with GitHub Actions, automated testing, Docker builds, and deployment
                  to cloud environments.
                </p>
              </div>
            </div>
            {/* Project 3 */}
            <div className="project-card">
              <div className="window-header" style={{ background: "#333", color: "#fff" }}>
                <span>INFRA_TERRAFORM</span>
                <div className="window-controls">
                  <button className="window-btn" aria-label="Minimize">
                    <span className="minimize-icon"></span>
                  </button>
                  <button className="window-btn" aria-label="Maximize">
                    <span className="maximize-icon"></span>
                  </button>
                  <button className="window-btn window-close" aria-label="Close">
                    <span className="close-icon"></span>
                  </button>
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80"
                alt="Cloud Infrastructure"
                className="project-img"
              />
              <div className="project-info">
                <span className="project-tag">#TERRAFORM #AWS #IaC</span>
                <h3 className="project-title">AWS Infrastructure as Code</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Provisioned scalable AWS infrastructure using Terraform modules including VPC, ECS, RDS, and S3 with
                  state management.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Marquee - DevOps-themed content */}
      <div className="marquee-container">
        <div className="marquee-text">
          <span>OPEN TO OPPORTUNITIES • </span>
          <span>AUTOMATE EVERYTHING • </span>
          <span>INFRASTRUCTURE AS CODE • </span>
          <span>SHIP FAST, SHIP SAFE • </span>
          <span>OPEN TO OPPORTUNITIES • </span>
          <span>AUTOMATE EVERYTHING • </span>
          <span>INFRASTRUCTURE AS CODE • </span>
          <span>SHIP FAST, SHIP SAFE • </span>
        </div>
      </div>

      <div className="container">
        {/* Terminal Section - DevOps skills */}
        <section className="terminal-section" id="lab">
          <div className="terminal-header">SKILL_SCANNER.SH</div>
          <div className="terminal-row">
            <span className="prompt">{"ops@cloud:~$"}</span>
            <span className="command">kubectl get skills --all-namespaces</span>
          </div>
          <div className="terminal-row">
            <span className="output">{"> Scanning skill clusters..."}</span>
          </div>
          <div className="terminal-row">
            <span className="output">{"[████████████████] 100% - DOCKER & CONTAINERIZATION"}</span>
          </div>
          <div className="terminal-row">
            <span className="output">{"[██████████████░░] 85% - KUBERNETES & HELM"}</span>
          </div>
          <div className="terminal-row">
            <span className="output">{"[████████████░░░░] 75% - TERRAFORM & ANSIBLE"}</span>
          </div>
          <div className="terminal-row">
            <span className="output">{"[██████████████░░] 85% - CI/CD (GITHUB ACTIONS, JENKINS)"}</span>
          </div>
          <div className="terminal-row">
            <span className="output">{"[████████████░░░░] 75% - AWS / GCP / AZURE"}</span>
          </div>
          <div className="terminal-row">
            <span className="output">{"[██████████░░░░░░] 65% - MONITORING (PROMETHEUS, GRAFANA)"}</span>
          </div>
          <div className="terminal-row">
            <span className="prompt">{"ops@cloud:~$"}</span>
            <span className="command">cat /etc/languages</span>
          </div>
          <div className="terminal-row">
            <span className="output">{"> Python, Bash, Go, YAML, HCL"}</span>
          </div>
        </section>

        {/* Certifications Section - Added certifications */}
        <section id="certs" style={{ marginBottom: "100px" }}>
          <h2 className="section-title">Certifications</h2>
          <div className="certs-grid">
            <div className="cert-card">
              <div className="cert-icon">
                <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M70 35C60 35 52 42 50 50C48 42 40 35 30 35C17 35 10 45 10 55C10 65 17 75 30 75C40 75 48 68 50 60C52 68 60 75 70 75C83 75 90 65 90 55C90 45 83 35 70 35ZM30 65C22 65 20 58 20 55C20 52 22 45 30 45C38 45 42 52 42 55C42 58 38 65 30 65ZM70 65C62 65 58 58 58 55C58 52 62 45 70 45C78 45 80 52 80 55C80 58 78 65 70 65Z"
                    fill="var(--accent)"
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />
                  <circle cx="50" cy="55" r="6" fill="var(--accent)" />
                </svg>
              </div>
              <div className="cert-info">
                <h3>DevOps Engineer</h3>
                <p>Tutedude</p>
                <span className="cert-date">In Progress</span>
              </div>
            </div>
            <div className="cert-card">
              <div className="cert-icon">🐳</div>
              <div className="cert-info">
                <h3>Docker Certified Associate</h3>
                <p>Docker Inc.</p>
                <span className="cert-date">Planned 2026</span>
              </div>
            </div>
            <div className="cert-card">
              <div className="cert-icon">⎈</div>
              <div className="cert-info">
                <h3>CKA - Kubernetes Admin</h3>
                <p>CNCF</p>
                <span className="cert-date">Planned 2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer - Updated branding */}
        <footer id="contact">
          <div className="footer-logo">
            <p style={{ color: "var(--accent)", fontSize: "0.8rem", marginBottom: "10px" }}>END_OF_FILE</p>
            <h2>
              DEVOPS
              <br />
              2025©
            </h2>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ marginBottom: "20px" }}>
              <a
                href="http://linkedin.com/in/nivetha-inbu"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--text-primary)", textDecoration: "none", marginLeft: "20px" }}
              >
                LINKEDIN
              </a>
              <a
                href="https://github.com/nivetha1706"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--text-primary)", textDecoration: "none", marginLeft: "20px" }}
              >
                GITHUB
              </a>
              <a
                href="mailto:nivetha170606@gmail.com"
                style={{ color: "var(--text-primary)", textDecoration: "none", marginLeft: "20px" }}
              >
                EMAIL
              </a>
            </div>
            <p className="copyright">AUTOMATING THE CLOUD. ONE PIPELINE AT A TIME.</p>
          </div>
        </footer>

        <div className="footer-badge">
          <div className="badge-content-footer">
            <span className="badge-label">Built by</span>
            <span className="badge-highlight">Nivetha</span>
          </div>
        </div>
      </div>
    </>
  )
}

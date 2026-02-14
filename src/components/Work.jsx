import useTheme from "../hooks/useTheme";

export default function Work() {
  const { isDarkTheme, toggleTheme } = useTheme();

  return (
    <>
      <nav className="nav">
        <div className="logo">
          <a href="/">
            <img src="/images/mx-3.png" alt="" />
          </a>
        </div>
        <div className="contain-nav">
          <div className="social-icon flex-row">
            <a href="https://twitter.com/MorterX_"><i className="fab fa-twitter"></i></a>
            <a href="https://www.facebook.com/morterx"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/morterx_"><i className="fab fa-instagram"></i></a>
          </div>
          <div className="menu">
            <span>
              <a href="/about">About &amp; Services</a>
            </span>
          </div>
          <button
            id="bulbBtn"
            type="button"
            className={isDarkTheme ? "on" : ""}
            onClick={toggleTheme}
          >
            <i className="fas fa-lightbulb"></i>
          </button>
        </div>
      </nav>

      <div className="work-header">
        <h1>OUR</h1>
        <h1>WORK</h1>
      </div>

      <div className="works work-list">
        <section className="project project-1">
          <a href="/work">
            <div className="project-img">
              <img src="/images/blog1.PNG" alt="Project 1" />
            </div>
            <div className="project-desc">
              <span className="project-num">01</span>
              <span className="project-hover">
                <span className="project-clint">Blog</span>
                <span className="project-view">View Project</span>
              </span>
              <h3>A Blog about Amazing Place on Earth</h3>
            </div>
          </a>
        </section>

        <section className="project project-2">
          <a href="/work">
            <div className="project-img">
              <img src="/images/muslumcreation.PNG" alt="Project 2" />
            </div>
            <div className="project-desc">
              <span className="project-num">02</span>
              <span className="project-hover">
                <span className="project-clint">Documentry</span>
                <span className="project-view">View Project</span>
              </span>
              <h3>It&apos;s a Documentry About Muslims Creation</h3>
            </div>
          </a>
        </section>

        <section className="project project-3">
          <a href="/">
            <div className="project-img">
              <img src="/images/blog1.PNG" alt="Project 3" />
            </div>
            <div className="project-desc">
              <span className="project-num">03</span>
              <h3>Placeholder Project</h3>
            </div>
          </a>
        </section>
      </div>

      <div className="contact-info">
        <h2>
          GOT A PROJECT?
          <br />
          <a href="/contact">LET&apos;S TALK<span>(WE&apos;RE READY!)</span></a>
        </h2>
      </div>

      <div className="information">
        <div className="info-content">
          <div className="about">
            <div className="title">We are building digital experience and interface</div>
            <p>Focused on digital design, we help companies and startups build apps and websites.</p>
            <div className="line"></div>
            <a href="/about">About Us</a>
          </div>
          <div className="yeah">
            <div className="tag">Contact</div>
            <span className="title">Interested?<br />Lets Get In Touch!</span>
            <div className="contact">
              <div className="icon">
                <svg width="16" height="11" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M.254 10.188H15.12V.438H.254v9.75zm2.403-8.635h10.075L7.72 4.923l-5.062-3.37zm-1.287.484l6.352 4.228 6.283-4.222v7.03H1.37V2.037z"
                    fill="#FFFFFF"
                    fillRule="evenodd"
                  ></path>
                </svg>
              </div>
              <a href="mailto:hello@morterx.com" className="mail" data-status="Click To Mail">hello@morterx.com</a>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <div className="social">
          <a href="https://twitter.com/MorterX_" className="social-icon" target="_blank" rel="noreferrer">Twitter</a>
          <div className="divider"></div>
          <a href="https://www.facebook.com/morterx" className="social-icon" target="_blank" rel="noreferrer">Facebook</a>
          <div className="divider"></div>
          <a href="https://www.instagram.com/morterx_/" className="social-icon" target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <div className="back-btn">
          <a href="#">BACK TO TOP</a>
        </div>
        <div className="comment">
          <a href="/about">ABOUT US</a>
          <div className="divider"></div>
          <p>hello@morterx.com</p>
        </div>
      </footer>
    </>
  );
}



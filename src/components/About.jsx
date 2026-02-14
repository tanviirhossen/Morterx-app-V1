import useTheme from "../hooks/useTheme";

export default function About() {
  const { isDarkTheme, toggleTheme } = useTheme();

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      <nav className="nav">
        <div className="logo">
          <a href="/">
            <img src="/images/mx-3.png" alt="MorterX logo" />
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
              <a href="/">Back to Home</a>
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

      <div className="about-us">
        <div className="about-header">
          <h1>
            <span className="s1">ALL</span>
            <br />
            <span className="s2">ABOUT</span>
            <br />
            <span className="s3">
              Morter
              <img src="/images/mx-3.png" alt="" />
            </span>
          </h1>
        </div>

        <section className="align">
          <article className="article">
            <div className="f-p1">
              <p>
                <span className="w-1">HELLO!</span>
                MorterX is website design and developing team. We&apos;ve earned the trust of our
                clients through bold and quality work.
                <a href="/work" className="w-3">
                  {" "}and more. <sup className="w-4">(OUR WORK)</sup>
                </a>
              </p>
            </div>

            <div className="f">
              <div className="f-p2">
                <p>
                  Here since 2021, we believe in taking on challenges. In turn, we challenge ourselves
                  and our partners, molding every idea into something exceptional.
                </p>
              </div>
              <div className="f-img">
                <img src="/images/ceo-3.jpg" alt="ceo" />
                <p>
                  TANVIR HOSSEN, <span>CEO OF MorterX</span>
                </p>
              </div>
            </div>

            <div className="f-p3">
              <p>
                Our vision is simple and honest:
                <span className="w-2"> We want to do top work.</span> Every design and every line of
                code is something MorterX proudly stands behind.
              </p>
            </div>

            <div className="f-p4">
              <p>
                We are
                <a href="#team" className="w-3" onClick={(e) => scrollToSection(e, "team")}>
                  {" "}curious individuals <sup className="w-4">(MEET US)</sup>
                </a>
                {" "}that stay busy and like it that way.
              </p>
            </div>

            <div className="f-p5">
              <p>
                Fearlessly going all in is what MorterX was built on. Our restless resolve is not
                going anywhere.
              </p>
            </div>

            <div className="f-btn h-btn">
              <button className="btn btn-2" type="button">
                <a href="#team" onClick={(e) => scrollToSection(e, "team")}>
                  <span className="h-btn-1">MEET OUR TEAM</span>
                  <span className="h-btn-2">MEET OUR TEAM</span>
                </a>
              </button>
              <button className="btn btn-3" type="button">
                <a href="#expect" onClick={(e) => scrollToSection(e, "expect")}>
                  <span className="h-btn-1">WHAT YOU CAN EXPECT</span>
                  <span className="h-btn-2">WHAT YOU CAN EXPECT</span>
                </a>
              </button>
            </div>
          </article>
        </section>

        <section className="value">
          <span className="value-header">
            <h1>Values</h1>
            <h1>&amp; Process</h1>
          </span>

          <div className="value-content">
            <div className="value-content-header">
              <h1>Using the right tools with a structured process leads to successful collaboration.</h1>
            </div>
            <div className="process-list">
              <ul>
                <li><div className="number">1.</div><h3>Research</h3></li>
                <li><div className="number">2.</div><h3>Prototype</h3></li>
                <li><div className="number">3.</div><h3>Design</h3></li>
                <li><div className="number">4.</div><h3>Build</h3></li>
              </ul>
            </div>
          </div>

          <div className="team" id="team">
            <div className="team-header">
              <h1>Meet</h1>
              <h1>our team</h1>
            </div>
            <article className="team-article">
              <p className="a-p1">
                <span className="w-1">BIGGEST ASSET</span>
                MorterX is a community of thoughtful engineers, designers and product managers.
                <a href="/work" className="w-3">
                  {" "} (OUR WORK)
                </a>
              </p>
              <p className="a-p2">
                Ask anyone on our team why they are here, and they will tell you it is because of the
                people.
              </p>
              <ul>
                <li>You can contact anyone in our team.</li>
                <li>We are always active and available.</li>
                <li>We remain honest from first chat to finish line.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="team-details">
          <div className="members">
            <a href="/portfolio">
              <img src="/images/ceo-3.jpg" alt="Tanvir Hossen" />
            </a>
            <div className="members-description">
              <h2>
                I&apos;m Tanvir Hossen, a full-stack developer and Product / UI - UX Designer currently
                living in Dhaka, Bangladesh.
              </h2>
              <a href="/portfolio">
                <div className="members-details">
                  <img src="/images/ceo-3.jpg" alt="Tanvir Hossen profile" />
                  <p>
                    TANVIR HOSSEN, <span>FOUNDER &amp; CEO. MorterX</span>
                  </p>
                </div>
                <hr className="short-line short-line-placeing" />
              </a>
            </div>
          </div>
        </section>

        <section className="expect" id="expect">
          <h2 className="expection-header">What you can expect</h2>
          <div className="expection">
            <div className="number">
              <svg width="560" height="556" viewBox="0 0 560 556" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 416.327v6.212C2 504.077 34.614 553 116.927 553h326.146C525.385 553 558 504.077 558 422.539v-6.212c0-81.538-32.615-130.461-114.927-130.461H116.927C34.614 285.866 2 334.789 2 416.327Zm128.905-43.487h298.19c38.827 0 49.698 17.861 49.698 46.593 0 28.732-10.871 46.593-49.698 46.593h-298.19c-38.827 0-49.698-17.861-49.698-46.593 0-28.732 10.871-46.593 49.698-46.593ZM475.687 82.761H8.212v63.678L47.04 258.262h80.76l-27.179-88.527h375.067v88.527h76.101V2h-76.101v80.761Z" stroke="#536691" strokeWidth="3.996"></path>
              </svg>
            </div>
            <div className="expect-details">
              <h2>DRIVE</h2>
              <p>
                Terms like good enough have no place in our vocabulary. The will to deliver work we
                truly believe in pushes us to the extraordinary.
              </p>
              <span>
                <svg fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                  <path fillRule="evenodd" clipRule="evenodd" d="M11.2396 6.99425 6.58589 2.34052 7.99896.92517l7.06694 7.06695-.0005.00056.0044.00446-7.06126 7.07266-1.41421-1.4142 4.65307-4.66055-9.02388.00363-.0445.00002-.00081-2.00081.0445-.00002.00041 1.00041-.0004-1.00041 9.01688-.00362Z" fill="currentColor"></path>
                </svg>
                <a href="#bs" onClick={(e) => scrollToSection(e, "bs")}>OK, WHAT ELSE?</a>
              </span>
            </div>
          </div>
          <div className="expection" id="bs">
            <div className="number">
              <svg width="560" height="551" viewBox="0 0 560 556" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 412.421v6.208C2 500.111 34.614 549 116.927 549h326.146C525.385 549 558 500.111 558 418.629v-6.208c0-81.481-32.615-130.37-114.927-130.37H116.927C34.614 282.051 2 330.94 2 412.421Zm128.905-43.457h298.19c38.827 0 49.698 17.849 49.698 46.561 0 28.713-10.871 46.561-49.698 46.561h-298.19c-38.827 0-49.698-17.848-49.698-46.561 0-28.712 10.871-46.561 49.698-46.561ZM202.346 258.085v-85.362H123.14c-37.274 0-46.593-16.296-46.593-41.128 0-24.833 9.319-42.681 46.593-42.681h52.804c28.732 0 45.039 18.624 84.643 59.753 52.028 54.321 96.29 110.97 165.402 110.97h125.799V2H477.24v170.723h-49.698c-29.508 0-59.017-29.488-102.503-74.497C275.341 47.009 245.832 2 177.497 2h-63.676C33.061 2 2 47.009 2 129.267v1.552c0 82.257 31.061 127.266 111.821 127.266h88.525Z" stroke="#282828" strokeWidth="4"></path>
              </svg>
            </div>
            <div className="expect-details">
              <h2>NO BS</h2>
              <p>
                No empty promises. No sugarcoating. We remain honest, from the very first chat to
                the finish line.
              </p>
              <span>
                <svg fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                  <path fillRule="evenodd" clipRule="evenodd" d="M11.2396 6.99425 6.58589 2.34052 7.99896.92517l7.06694 7.06695-.0005.00056.0044.00446-7.06126 7.07266-1.41421-1.4142 4.65307-4.66055-9.02388.00363-.0445.00002-.00081-2.00081.0445-.00002.00041 1.00041-.0004-1.00041 9.01688-.00362Z" fill="currentColor"></path>
                </svg>
                <a href="#mind" onClick={(e) => scrollToSection(e, "mind")}>GOT IT, NEXT PLEASE</a>
              </span>
            </div>
          </div>
          <div className="expection" id="mind">
            <div className="number">
              <svg width="560" height="551" viewBox="0 0 560 556" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 412.864v6.257c0 82.123 32.85 131.397 115.754 131.397h328.492c82.905 0 115.754-49.274 115.754-131.397v-6.257c0-82.123-32.849-131.397-115.754-131.397H115.754C32.849 281.467 0 330.741 0 412.864Zm129.832-43.799h300.336c39.106 0 50.055 17.989 50.055 46.927 0 28.939-10.949 46.928-50.055 46.928H129.832c-39.106 0-50.055-17.989-50.055-46.928 0-28.938 10.95-46.927 50.055-46.927ZM183.017 0h-67.263C31.284 0 0 48.492 0 128.268v5.475c0 79.777 31.285 128.268 115.754 128.268h61.006v-86.033h-51.62c-38.324 0-50.056-19.553-50.056-40.671v-7.039c0-21.117 11.732-40.67 50.056-40.67h58.659c36.76 0 50.056 17.207 50.056 45.363v58.659h73.519v-66.48c0-21.118 13.296-37.542 42.235-37.542h85.251c38.324 0 50.056 19.553 50.056 40.67v5.475c0 21.117-11.732 40.67-50.056 40.67h-64.134v87.598h73.52c76.648 0 115.754-40.67 115.754-120.447v-21.117C560 40.67 520.894 0 444.246 0h-96.201c-29.721 0-69.609 5.475-78.995 53.184C262.011 7.821 217.43 0 183.017 0Z" fill="#181818"></path>
              </svg>
            </div>
            <div className="expect-details">
              <h2>OPEN MIND</h2>
              <p>
                All opinions have value, and pausing to listen can do wonders. Nurturing a community
                of team players who respect one another is at our core.
              </p>
              <span>
                <svg fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                  <path fillRule="evenodd" clipRule="evenodd" d="M11.2396 6.99425 6.58589 2.34052 7.99896.92517l7.06694 7.06695-.0005.00056.0044.00446-7.06126 7.07266-1.41421-1.4142 4.65307-4.66055-9.02388.00363-.0445.00002-.00081-2.00081.0445-.00002.00041 1.00041-.0004-1.00041 9.01688-.00362Z" fill="currentColor"></path>
                </svg>
                <a href="#contact" onClick={(e) => scrollToSection(e, "contact")}>COOL, GOT PROOF?</a>
              </span>
            </div>
          </div>
        </section>
      </div>

      <div className="contact-info about-contact" id="contact">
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
            <p>Focused on digital design over these years we helped companies and startups build apps and websites.</p>
            <div className="line"></div>
            <a href="/work">OUR WORK</a>
          </div>
          <div className="yeah">
            <div className="tag">Contact</div>
            <span className="title">
              Interested&nbsp;?
              <br />
              Lets Get In Touch&nbsp;!
            </span>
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
              <a href="mailto:hello@morterx.com" className="mail" data-status="Click To Mail">
                hello@morterx.com
              </a>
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
          <a href="/work">OUR WORK</a>
          <div className="divider"></div>
          <p>hello@morterx.com</p>
        </div>
      </footer>
    </>
  );
}

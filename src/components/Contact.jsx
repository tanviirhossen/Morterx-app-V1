import { useEffect, useRef } from "react";
import intlTelInput from "intl-tel-input";
import "intl-tel-input/build/css/intlTelInput.css";

export default function Contact() {
  const phoneInputRef = useRef(null);

  useEffect(() => {
    const input = document.querySelector("#telephone");
    if (!input) return undefined;

    const iti = intlTelInput(input, {
      allowDropdown: true,
      autoHideDialCode: true,
      autoPlaceholder: "polite",
      geoIpLookup: null,
      preferredCountries: ["bd", "us"],
    });

    return () => {
      iti.destroy();
    };
  }, []);

  function isNumberKey(evt) {
    const charCode = evt.which ? evt.which : evt.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      evt.preventDefault();
      return false;
    }
    return true;
  }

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
              <a href="/">
                About & Services
              </a>
            </span>
          </div>
        </div>
      </nav>

      <section className="flex-column">
        <div className="Contact-content flex-column">
          <h1><span>LET&apos;S</span>TALK</h1>
          <hr className="short-line short-line-placeing" />
          <div className="from-width">
            <form action="" id="form" method="post" autoComplete="on" className="form">
              <div className="name">
                <div className="col-1">
                  <label className="form-input">
                    <input type="text" name="first_name" className="form-input-feild" placeholder=" " id="fname" required />
                    <div className="form-input-border"></div>
                    <div className="form-label">First Name *</div>
                    <div className="form-msg-error">Required *</div>
                  </label>
                </div>
                <div className="col-1">
                  <label className="form-input">
                    <input type="text" name="last_name" className="form-input-feild" placeholder=" " id="lname" required />
                    <div className="form-input-border"></div>
                    <div className="form-label">Last Name *</div>
                    <div className="form-msg-error">Required *</div>
                  </label>
                </div>
              </div>

              <div className="col-2">
                <label className="form-input">
                  <input type="email" name="email" className="form-input-feild" placeholder=" " id="email" required />
                  <div className="form-input-border"></div>
                  <div className="form-label">Email *</div>
                  <div className="form-msg-error">Required *</div>
                </label>
              </div>

              <div className="col-2 phone-sizing">
                <label className="form-input level-sizing">
                  <input
                    className="form-input-feild telephone"
                    name="tel"
                    type="tel"
                    placeholder=" "
                    id="telephone"
                    ref={phoneInputRef}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={15}
                    onKeyPress={isNumberKey}
                    required
                  />
                  <div className="form-input-border"></div>
                  <div className="form-label">Phone Number *</div>
                  <div className="tel-msg-error">Required *</div>
                </label>
              </div>

              <div className="col-2">
                <label className="form-input">
                  <input type="text" name="company" className="form-input-feild" placeholder=" " id="company" />
                  <div className="form-input-border"></div>
                  <div className="form-label">Company</div>
                </label>
              </div>

              <div className="name question">
                <div className="col-1">
                  <label className="form-input">
                    <input type="tel" name="budget" className="form-input-feild" placeholder=" " id="budget" />
                    <div className="form-input-border"></div>
                    <div className="form-label">EXPECTED BUDGET</div>
                  </label>
                </div>
                <div className="col-1">
                  <label className="form-input">
                    <input type="text" name="question" className="form-input-feild" placeholder=" " id="question" />
                    <div className="form-input-border"></div>
                    <div className="form-label">HOW DID YOU HEAR ABOUT US?</div>
                  </label>
                </div>
              </div>

              <div className="col-2">
                <h2 className="textarea-heading">HOW CAN WE HELP?</h2>
                <label className="form-input textarea-sizing">
                  <textarea name="message" className="textarea" placeholder=" " id="textarea" required></textarea>
                  <div className="form-label">Your Message... *</div>
                  <div className="form-msg-error">Required *</div>
                </label>
              </div>

              <div className="col-2">
                <button type="submit" name="submit" value="submit" className="btn contact-btn">
                  <span className="tbtn cbtn">SEND</span>
                  <span className="ffbtn sbtn">SEND</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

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


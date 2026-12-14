
import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4">

      <h4>MyWebsite</h4>

      <p>Follow Us On Social Media</p>

      {/* Footer Navigation */}
      <div className="footer-links mb-3">

        <a href="#home" className="text-white mx-3">
          Home
        </a>

        <a href="#work" className="text-white mx-3">
          Work
        </a>

        <a href="#contact" className="text-white mx-3">
          Contact
        </a>

      </div>

      {/* Social Media */}
      <div className="mb-3">

        <a
          href="https://www.linkedin.com/in/your-username/"
          target="_blank"
          rel="noreferrer"
          className="text-white mx-2"
        >
          <i className="bi bi-linkedin"></i>
        </a>

        <a
          href="https://github.com/your-username"
          target="_blank"
          rel="noreferrer"
          className="text-white mx-2"
        >
          <i className="bi bi-github"></i>
        </a>

      </div>

      <hr />

      <p className="mb-0">
        © 2026 MyWebsite. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;

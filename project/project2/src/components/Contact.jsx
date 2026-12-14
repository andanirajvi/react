
import React from "react";

function Contact() {
  return (
    <section id="contact" className="bg-light py-5">

      <div className="container">

        <h2 className="text-center fw-bold mb-4">
          Contact Us
        </h2>

        <div className="row justify-content-center">

          {/* Contact Form */}
          <div className="col-md-6 mb-4">

            <form className="card shadow p-4">

              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Enter your message"
                ></textarea>
              </div>

              <button type="button" className="btn btn-primary">
                Send Message
              </button>

            </form>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-4">

            <div className="card shadow p-4 h-100">

              <h4 className="mb-3">Connect With Me</h4>

              <p>
                You can connect with me through these platforms.
              </p>

              <a
                href="https://www.linkedin.com/in/rajvi-andani-199030426/"
                target="_blank"
                // rel="noreferrer"
                className="btn btn-outline-primary mb-3"
              >
                {/* <i className="bi bi-linkedin me-2"></i> */}
                LinkedIn
              </a>

              <a
                href="https://github.com/andanirajvi"
                target="_blank"
                // rel="noreferrer"
                className="btn btn-outline-dark mb-3"
              >
                {/* <i className="bi bi-github me-2"></i> */}
                GitHub
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;

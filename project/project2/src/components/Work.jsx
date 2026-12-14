import React from "react";

function Work() {
  return (
    <section id="work" className="container py-5">

      <h2 className="text-center fw-bold mb-4">
        Our Work
      </h2>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card shadow h-100">
            <img src="https://picsum.photos/id/1/400/250"
              className="card-img-top" alt="Web Design" />
            <div className="card-body text-center">
              <h5 className="card-title">Web Design</h5>
              <p className="card-text">
                We create attractive and responsive websites.
              </p>

              <a
                href="/project4.html"
                target="_blank"
                className="btn btn-primary"
              >
                Read More
              </a>

            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow h-100">
            <img src="https://picsum.photos/id/20/400/250"
              className="card-img-top" alt="Development" />
            <div className="card-body text-center">
              <h5 className="card-title">Development</h5>
              <p className="card-text">
                We develop modern web applications.
              </p>
              <a
                href="/project2.html"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Read More
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow h-100">
            <img src="https://picsum.photos/id/3/400/250"
              className="card-img-top" alt="Graphic Design" />
            <div className="card-body text-center">
              <h5 className="card-title">Graphic Design</h5>
              <p className="card-text">
                We design creative graphics and logos.
              </p>
              <a
                href="/task.html"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Read More
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Work;
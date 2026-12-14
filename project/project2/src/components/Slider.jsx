import React from "react";

function Slider() {
  return (
    <div id="home" className="carousel slide" data-bs-ride="carousel">

      <div className="carousel-inner">

        <div className="carousel-item active">
          <img
            src="https://picsum.photos/id/1018/1400/600"
            className="d-block w-100 slider-img"
            alt="Slide 1"
          />
          <div className="carousel-caption">
            <h1>Welcome To My Website</h1>
            <p>We Create Beautiful Websites</p>
            <button className="btn btn-primary">Explore More</button>
          </div>
        </div>

        <div className="carousel-item">
          <img
            src="https://picsum.photos/id/1015/1400/600"
            className="d-block w-100 slider-img"
            alt="Slide 2"
          />
          <div className="carousel-caption">
            <h1>Creative Design</h1>
            <p>Modern And Responsive Design</p>
          </div>
        </div>

        <div className="carousel-item">
          <img
            src="https://picsum.photos/id/1019/1400/600"
            className="d-block w-100 slider-img"
            alt="Slide 3"
          />
          <div className="carousel-caption">
            <h1>Best Services</h1>
            <p>Make Your Business Better</p>
          </div>
        </div>

      </div>

      <button className="carousel-control-prev" type="button"
        data-bs-target="#home" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button"
        data-bs-target="#home" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  );
}

export default Slider;
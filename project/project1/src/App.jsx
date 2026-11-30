import "./App.css";

function App() {
  return (
    <div>

      {/* Navbar */}

      <nav>
        <h2>BMW</h2>
        <a href="#home">Home</a>
        <a href="#models">All Models</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      {/*  Sidebar */}

      <div className="sidebar">
        <h2>Categories</h2>

        <p>SUV</p>
        <p>Sedan</p>
        <p>Coupe</p>
        <p>Convertible</p>
      </div>

      {/* Home */}

      <div id="home" className="home">
        <h1>Welcome To BMW</h1>
        <h2>Sheer Driving Pleasure</h2>
        <a href="#models">Explore Models</a>
      </div>

      {/* Models */}

      <div id="models" className="models">

        <h1>Discover All BMW Models</h1>

        <div className="cars">

          <div className="hero">
            <h2>X7</h2>
            <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500" />
            <p>Petrol</p>
          </div>

          <div className="hero">
            <h2>X5</h2>
            <img src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=500" />
            <p>Diesel</p>
          </div>

          <div className="hero">
            <h2>i5</h2>
            <img src="https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=500" />
            <p>Electric</p>
          </div>

          <div className="hero">
            <h2>M5</h2>
            <img src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500" />
            <p>Hybrid</p>
          </div>

        </div>
      </div>

       {/* About  */}

      <div id="about" className="about">
        <h1>About BMW</h1>
        <p>BMW is a famous luxury car company.</p>
        <p>BMW is known for luxury, performance and design.</p>
      </div>

      {/* Contact */}

      <div id="contact" className="contact">
        <h1>Contact Us</h1>

        <input type="text" placeholder="Enter Name" /><br />
        <input type="email" placeholder="Enter Email" /><br />
        <textarea placeholder="Enter Message"></textarea>

        <button>Submit</button>
      </div>

    </div>
  );
}

export default App;
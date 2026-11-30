
import "bootstrap/dist/css/bootstrap.min.css";

function Footer() {
    return (
        <footer className="container-fluid bg-dark text-white text-center py-4">

            <h3 className="mb-3">My Website</h3>

            <p className="mb-3">
                © 2026 My Website. All Rights Reserved.
            </p>

            <nav className="d-flex justify-content-center gap-4">
                <a href="#home" className="text-white text-decoration-none">
                    Home
                </a>

                <a href="#about" className="text-white text-decoration-none">
                    About
                </a>

                <a href="#contact" className="text-white text-decoration-none">
                    Contact
                </a>
            </nav>

        </footer>
    );
}

export default Footer;


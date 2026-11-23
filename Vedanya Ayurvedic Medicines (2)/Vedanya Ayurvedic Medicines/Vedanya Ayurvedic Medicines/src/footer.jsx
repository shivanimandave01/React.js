
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer py-5">
      <div className="footerText">
        <h1 className="fw-bold headfooter">From Nature. From Ayurveda. From Trust.</h1>
        <i>Pure Wellness products crafted with honesty.</i>
      </div>
      <div className="footerContact">
        <div className="row g-4">
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Ojaswat Ayurveda</h5>
            <p className="mb-0">
              Blending ancient Ayurvedic wisdom with modern hygiene standards to bring you pure,
              natural wellness products.
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Connect With Us</h5>
            <ul className="list-unstyled footer-links d-flex gap-3">
              <li><a href="#" aria-label="Instagram"><i className="bi bi-instagram"></i></a></li>
              <li><a href="#" aria-label="Facebook"><i className="bi bi-facebook"></i></a></li>
              <li><a href="#" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a></li>
            </ul>
          </div>
        </div>

        <div className="border-top mt-4 pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="mb-2 mb-md-0">© 2026 Vedanya Ayurved. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

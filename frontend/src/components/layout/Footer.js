import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-3 mb-4 mb-md-0">
            <h5 className="mb-3">E-Commerce</h5>
            <p className="text-muted">
              Your one-stop shop for all your shopping needs. Quality products, fast delivery, and excellent customer service.
            </p>
            <div className="social-icons">
              <a href="#!" className="text-white me-3"><i className="fab fa-facebook-f"></i></a>
              <a href="#!" className="text-white me-3"><i className="fab fa-twitter"></i></a>
              <a href="#!" className="text-white me-3"><i className="fab fa-instagram"></i></a>
              <a href="#!" className="text-white"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          
          <div className="col-md-3 mb-4 mb-md-0">
            <h5 className="mb-3">Shop</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/?category=Electronics" className="text-muted">Electronics</Link>
              </li>
              <li className="mb-2">
                <Link to="/?category=Clothing" className="text-muted">Clothing</Link>
              </li>
              <li className="mb-2">
                <Link to="/?category=Books" className="text-muted">Books</Link>
              </li>
              <li className="mb-2">
                <Link to="/?category=Home" className="text-muted">Home & Kitchen</Link>
              </li>
              <li>
                <Link to="/?category=Beauty" className="text-muted">Beauty & Personal Care</Link>
              </li>
            </ul>
          </div>
          
          <div className="col-md-3 mb-4 mb-md-0">
            <h5 className="mb-3">Customer Service</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#!" className="text-muted">Contact Us</a>
              </li>
              <li className="mb-2">
                <a href="#!" className="text-muted">Shipping Policy</a>
              </li>
              <li className="mb-2">
                <a href="#!" className="text-muted">Returns & Refunds</a>
              </li>
              <li className="mb-2">
                <a href="#!" className="text-muted">FAQ</a>
              </li>
              <li>
                <a href="#!" className="text-muted">Terms & Conditions</a>
              </li>
            </ul>
          </div>
          
          <div className="col-md-3">
            <h5 className="mb-3">Newsletter</h5>
            <p className="text-muted mb-3">Subscribe to our newsletter for the latest products and offers.</p>
            <form>
              <div className="input-group mb-3">
                <input type="email" className="form-control" placeholder="Your Email" aria-label="Your Email" />
                <button className="btn btn-primary" type="button">Subscribe</button>
              </div>
            </form>
            <div className="payment-methods mt-3">
              <i className="fab fa-cc-visa me-2 text-muted fs-4"></i>
              <i className="fab fa-cc-mastercard me-2 text-muted fs-4"></i>
              <i className="fab fa-cc-amex me-2 text-muted fs-4"></i>
              <i className="fab fa-cc-paypal text-muted fs-4"></i>
            </div>
          </div>
        </div>
        
        <hr className="my-4" />
        
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-md-0 text-muted">&copy; {new Date().getFullYear()} E-Commerce. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <a href="#!" className="text-muted me-3">Privacy Policy</a>
            <a href="#!" className="text-muted">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
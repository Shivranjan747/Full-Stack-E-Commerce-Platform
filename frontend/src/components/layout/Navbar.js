import React from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { logout } from '../../redux/actions/auth';

const Navbar = ({ auth: { isAuthenticated, loading, user }, cart: { itemCount }, logout }) => {
  const authLinks = (
    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
      <li className="nav-item">
        <Link className="nav-link" to="/cart">
          <i className="fas fa-shopping-cart"></i> Cart
          {itemCount > 0 && (
            <span className="badge bg-danger ms-1">{itemCount}</span>
          )}
        </Link>
      </li>
      <li className="nav-item dropdown">
        <a
          className="nav-link dropdown-toggle"
          href="#"
          id="navbarDropdown"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <i className="fas fa-user"></i> {user && user.name}
        </a>
        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
          <li>
            <Link className="dropdown-item" to="/orders">
              <i className="fas fa-list"></i> My Orders
            </Link>
          </li>
          {user && user.role === 'ROLE_ADMIN' && (
            <li>
              <Link className="dropdown-item" to="/admin/dashboard">
                <i className="fas fa-tachometer-alt"></i> Admin Dashboard
              </Link>
            </li>
          )}
          <li><hr className="dropdown-divider" /></li>
          <li>
            <a onClick={logout} className="dropdown-item" href="#!">
              <i className="fas fa-sign-out-alt"></i> Logout
            </a>
          </li>
        </ul>
      </li>
    </ul>
  );

  const guestLinks = (
    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
      <li className="nav-item">
        <Link className="nav-link" to="/cart">
          <i className="fas fa-shopping-cart"></i> Cart
          {itemCount > 0 && (
            <span className="badge bg-danger ms-1">{itemCount}</span>
          )}
        </Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" to="/register">
          <i className="fas fa-user-plus"></i> Register
        </Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" to="/login">
          <i className="fas fa-sign-in-alt"></i> Login
        </Link>
      </li>
    </ul>
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <i className="fas fa-store"></i> E-Commerce
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="fas fa-home"></i> Home
              </Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="categoriesDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="fas fa-list"></i> Categories
              </a>
              <ul className="dropdown-menu" aria-labelledby="categoriesDropdown">
                <li>
                  <Link className="dropdown-item" to="/?category=Electronics">
                    Electronics
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/?category=Clothing">
                    Clothing
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/?category=Books">
                    Books
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/?category=Home">
                    Home & Kitchen
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/?category=Beauty">
                    Beauty & Personal Care
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
          <form className="d-flex mx-auto">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search products..."
              aria-label="Search"
            />
            <button className="btn btn-outline-light" type="submit">
              <i className="fas fa-search"></i>
            </button>
          </form>
          {!loading && (
            <>{isAuthenticated ? authLinks : guestLinks}</>
          )}
        </div>
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  logout: PropTypes.func.isRequired,
  auth: PropTypes.object.isRequired,
  cart: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  auth: state.auth,
  cart: state.cart
});

export default connect(mapStateToProps, { logout })(Navbar);
import React from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { addToCart } from '../../redux/actions/cart';
import { setAlert } from '../../redux/actions/alert';

const ProductCard = ({ product, addToCart, setAlert }) => {
  const handleAddToCart = () => {
    if (product.stock > 0) {
      addToCart(product.id, 1)
        .then(() => {
          setAlert('Product added to cart', 'success');
        })
        .catch(err => {
          setAlert(err.response?.data?.message || 'Failed to add product to cart', 'danger');
        });
    } else {
      setAlert('Product is out of stock', 'danger');
    }
  };

  return (
    <div className="card h-100 product-card">
      {product.stock <= 0 && (
        <div className="out-of-stock-badge">
          <span>Out of Stock</span>
        </div>
      )}
      <div className="product-image-container">
        <img
          src={product.imageUrl || 'https://via.placeholder.com/300'}
          className="card-img-top product-image"
          alt={product.title}
        />
      </div>
      <div className="card-body d-flex flex-column">
        <div className="product-category">{product.category}</div>
        <h5 className="card-title product-title">
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h5>
        <div className="product-price mb-2">${product.price.toFixed(2)}</div>
        <p className="card-text product-description">
          {product.description.length > 100
            ? `${product.description.substring(0, 100)}...`
            : product.description}
        </p>
        <div className="mt-auto d-grid gap-2">
          <button
            onClick={handleAddToCart}
            className="btn btn-primary"
            disabled={product.stock <= 0}
          >
            <i className="fas fa-cart-plus me-2"></i>
            Add to Cart
          </button>
          <Link
            to={`/products/${product.id}`}
            className="btn btn-outline-secondary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  addToCart: PropTypes.func.isRequired,
  setAlert: PropTypes.func.isRequired
};

export default connect(null, { addToCart, setAlert })(ProductCard);
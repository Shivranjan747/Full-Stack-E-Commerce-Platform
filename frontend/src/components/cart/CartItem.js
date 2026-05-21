import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const CartItem = ({ item, onUpdateQuantity, onRemoveItem }) => {
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 0 && value <= item.product.stock) {
      onUpdateQuantity(item.id, value);
    }
  };

  return (
    <div className="cart-item p-3 border-bottom">
      <div className="row align-items-center">
        <div className="col-md-2 col-4 mb-2 mb-md-0">
          <Link to={`/products/${item.product.id}`}>
            <img
              src={item.product.imageUrl || 'https://via.placeholder.com/100'}
              alt={item.product.title}
              className="img-fluid rounded"
            />
          </Link>
        </div>
        <div className="col-md-4 col-8 mb-2 mb-md-0">
          <h5 className="mb-1">
            <Link to={`/products/${item.product.id}`} className="text-decoration-none">
              {item.product.title}
            </Link>
          </h5>
          <div className="text-muted small">
            <span className="me-2">Category: {item.product.category}</span>
            <span>Stock: {item.product.stock}</span>
          </div>
        </div>
        <div className="col-md-2 col-4 mb-2 mb-md-0">
          <span className="fw-bold">${item.product.price.toFixed(2)}</span>
        </div>
        <div className="col-md-2 col-4 mb-2 mb-md-0">
          <div className="input-group input-group-sm">
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <i className="fas fa-minus"></i>
            </button>
            <input
              type="number"
              className="form-control text-center"
              value={item.quantity}
              onChange={handleQuantityChange}
              min="1"
              max={item.product.stock}
            />
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              disabled={item.quantity >= item.product.stock}
            >
              <i className="fas fa-plus"></i>
            </button>
          </div>
        </div>
        <div className="col-md-2 col-4 text-end">
          <div className="d-flex flex-column align-items-end">
            <span className="fw-bold mb-2">
              ${(item.product.price * item.quantity).toFixed(2)}
            </span>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onRemoveItem(item.id)}
            >
              <i className="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

CartItem.propTypes = {
  item: PropTypes.object.isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  onRemoveItem: PropTypes.func.isRequired
};

export default CartItem;
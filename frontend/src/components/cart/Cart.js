import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getCart, updateCartItem, removeFromCart, clearCart } from '../../redux/actions/cart';
import { setAlert } from '../../redux/actions/alert';
import CartItem from './CartItem';

const Cart = ({
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  setAlert,
  cart: { cartItems, total, loading },
  auth: { isAuthenticated }
}) => {
  useEffect(() => {
    getCart();
  }, [getCart]);

  const handleUpdateQuantity = (itemId, quantity) => {
    if (quantity < 1) {
      handleRemoveItem(itemId);
    } else {
      updateCartItem(itemId, quantity);
    }
  };

  const handleRemoveItem = (itemId) => {
    removeFromCart(itemId);
    setAlert('Item removed from cart', 'success');
  };

  const handleClearCart = () => {
    clearCart();
    setAlert('Cart cleared', 'success');
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">
        <i className="fas fa-shopping-cart me-2"></i> Your Shopping Cart
      </h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <div className="mb-4">
            <i className="fas fa-shopping-cart fa-5x text-muted"></i>
          </div>
          <h3>Your cart is empty</h3>
          <p className="text-muted mb-4">Looks like you haven't added any products to your cart yet.</p>
          <Link to="/" className="btn btn-primary">
            <i className="fas fa-shopping-bag me-2"></i> Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            <div className="card mb-4">
              <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Cart Items ({cartItems.length})</h5>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={handleClearCart}
                >
                  <i className="fas fa-trash me-1"></i> Clear Cart
                </button>
              </div>
              <div className="card-body p-0">
                {cartItems.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveItem={handleRemoveItem}
                  />
                ))}
              </div>
            </div>

            <div className="d-flex justify-content-between">
              <Link to="/" className="btn btn-outline-primary">
                <i className="fas fa-arrow-left me-2"></i> Continue Shopping
              </Link>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card">
              <div className="card-header bg-white">
                <h5 className="mb-0">Order Summary</h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-3">
                  <span>Subtotal:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Shipping:</span>
                  <span>{total > 50 ? 'Free' : '$5.00'}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3 fw-bold">
                  <span>Total:</span>
                  <span>${(total > 50 ? total : total + 5).toFixed(2)}</span>
                </div>

                {isAuthenticated ? (
                  <Link
                    to="/checkout"
                    className="btn btn-primary w-100 mt-3"
                    disabled={cartItems.length === 0}
                  >
                    <i className="fas fa-credit-card me-2"></i> Proceed to Checkout
                  </Link>
                ) : (
                  <div>
                    <Link to="/login" className="btn btn-primary w-100 mt-3">
                      <i className="fas fa-sign-in-alt me-2"></i> Login to Checkout
                    </Link>
                    <div className="text-center mt-3">
                      <small className="text-muted">
                        Don't have an account?{' '}
                        <Link to="/register">Register</Link>
                      </small>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="card mt-3">
              <div className="card-body">
                <h6 className="mb-3">We Accept</h6>
                <div className="d-flex justify-content-between">
                  <i className="fab fa-cc-visa fa-2x text-muted"></i>
                  <i className="fab fa-cc-mastercard fa-2x text-muted"></i>
                  <i className="fab fa-cc-amex fa-2x text-muted"></i>
                  <i className="fab fa-cc-paypal fa-2x text-muted"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

Cart.propTypes = {
  getCart: PropTypes.func.isRequired,
  updateCartItem: PropTypes.func.isRequired,
  removeFromCart: PropTypes.func.isRequired,
  clearCart: PropTypes.func.isRequired,
  setAlert: PropTypes.func.isRequired,
  cart: PropTypes.object.isRequired,
  auth: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  cart: state.cart,
  auth: state.auth
});

export default connect(mapStateToProps, {
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  setAlert
})(Cart);
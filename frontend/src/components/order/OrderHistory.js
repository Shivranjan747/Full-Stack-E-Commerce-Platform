import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getUserOrders } from '../../redux/actions/order';

const OrderHistory = ({ getUserOrders, order: { orders, loading } }) => {
  useEffect(() => {
    getUserOrders();
  }, [getUserOrders]);

  // Helper function to format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Helper function to get status badge color
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-warning';
      case 'PROCESSING':
        return 'bg-info';
      case 'SHIPPED':
        return 'bg-primary';
      case 'DELIVERED':
        return 'bg-success';
      case 'CANCELLED':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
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
        <i className="fas fa-history me-2"></i> Order History
      </h2>

      {orders.length === 0 ? (
        <div className="text-center py-5">
          <div className="mb-4">
            <i className="fas fa-shopping-bag fa-5x text-muted"></i>
          </div>
          <h3>No orders yet</h3>
          <p className="text-muted mb-4">You haven't placed any orders yet.</p>
          <Link to="/" className="btn btn-primary">
            <i className="fas fa-shopping-bag me-2"></i> Start Shopping
          </Link>
        </div>
      ) : (
        <div className="row">
          {orders.map(order => (
            <div className="col-md-6 mb-4" key={order.id}>
              <div className="card order-card h-100">
                <div className="card-header bg-white d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Order #{order.id}</h5>
                  <span className={`badge ${getStatusBadgeColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <strong>Date:</strong> {formatDate(order.createdAt)}
                  </div>
                  <div className="mb-3">
                    <strong>Items:</strong> {order.orderItems.length}
                  </div>
                  <div className="mb-3">
                    <strong>Total:</strong> ${order.total.toFixed(2)}
                  </div>
                  <div className="mb-3">
                    <strong>Shipping Address:</strong>
                    <address className="mb-0 mt-1">
                      {order.shippingAddress.firstName} {order.shippingAddress.lastName}<br />
                      {order.shippingAddress.address}<br />
                      {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                      {order.shippingAddress.country}
                    </address>
                  </div>
                  <div className="order-items-preview">
                    <strong>Items:</strong>
                    <ul className="list-group mt-2">
                      {order.orderItems.slice(0, 3).map(item => (
                        <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                          <div>
                            <span className="fw-bold">{item.quantity}x</span> {item.product.title}
                          </div>
                          <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </li>
                      ))}
                      {order.orderItems.length > 3 && (
                        <li className="list-group-item text-center text-muted">
                          + {order.orderItems.length - 3} more items
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
                <div className="card-footer bg-white">
                  <Link to={`/orders/${order.id}`} className="btn btn-outline-primary w-100">
                    <i className="fas fa-eye me-2"></i> View Order Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

OrderHistory.propTypes = {
  getUserOrders: PropTypes.func.isRequired,
  order: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  order: state.order
});

export default connect(mapStateToProps, { getUserOrders })(OrderHistory);
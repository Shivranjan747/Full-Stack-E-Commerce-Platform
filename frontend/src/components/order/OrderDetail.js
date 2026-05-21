import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getOrder } from '../../redux/actions/order';

const OrderDetail = ({ getOrder, order: { order, loading } }) => {
  const { id } = useParams();

  useEffect(() => {
    getOrder(id);
  }, [getOrder, id]);

  // Helper function to format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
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

  if (loading || !order) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="mb-4">
        <Link to="/orders" className="btn btn-outline-secondary">
          <i className="fas fa-arrow-left me-2"></i> Back to Orders
        </Link>
      </div>

      <div className="card mb-4">
        <div className="card-header bg-white">
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="mb-0">Order #{order.id}</h3>
            <span className={`badge ${getStatusBadgeColor(order.status)}`}>
              {order.status}
            </span>
          </div>
        </div>
        <div className="card-body">
          <div className="row mb-4">
            <div className="col-md-6">
              <h5>Order Information</h5>
              <p className="mb-1"><strong>Order Date:</strong> {formatDate(order.createdAt)}</p>
              <p className="mb-1"><strong>Payment Method:</strong> {order.paymentMethod}</p>
              {order.updatedAt !== order.createdAt && (
                <p className="mb-1"><strong>Last Updated:</strong> {formatDate(order.updatedAt)}</p>
              )}
            </div>
            <div className="col-md-6">
              <h5>Shipping Address</h5>
              <address>
                {order.shippingAddress.firstName} {order.shippingAddress.lastName}<br />
                {order.shippingAddress.address}<br />
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                {order.shippingAddress.country}<br />
                <strong>Phone:</strong> {order.shippingAddress.phone}
              </address>
            </div>
          </div>

          <h5 className="mb-3">Order Items</h5>
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th className="text-end">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.orderItems.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        {item.product.imageUrl && (
                          <img 
                            src={item.product.imageUrl} 
                            alt={item.product.title} 
                            className="me-3" 
                            style={{ width: '50px', height: '50px', objectFit: 'cover' }} 
                          />
                        )}
                        <div>
                          <Link to={`/products/${item.product.id}`} className="text-decoration-none">
                            {item.product.title}
                          </Link>
                          {item.product.category && (
                            <div className="small text-muted">{item.product.category.name}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>{item.quantity}</td>
                    <td className="text-end">${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3" className="text-end"><strong>Subtotal</strong></td>
                  <td className="text-end">${order.subtotal.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="3" className="text-end"><strong>Shipping</strong></td>
                  <td className="text-end">${order.shippingCost.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="3" className="text-end"><strong>Tax</strong></td>
                  <td className="text-end">${order.tax.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="3" className="text-end"><strong>Total</strong></td>
                  <td className="text-end"><strong>${order.total.toFixed(2)}</strong></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {order.status === 'DELIVERED' && (
        <div className="card border-success mb-4">
          <div className="card-body text-success">
            <h5 className="card-title">
              <i className="fas fa-check-circle me-2"></i> Order Completed
            </h5>
            <p className="card-text">Your order has been delivered successfully. Thank you for shopping with us!</p>
          </div>
        </div>
      )}

      {order.status === 'CANCELLED' && (
        <div className="card border-danger mb-4">
          <div className="card-body text-danger">
            <h5 className="card-title">
              <i className="fas fa-times-circle me-2"></i> Order Cancelled
            </h5>
            <p className="card-text">This order has been cancelled. If you have any questions, please contact customer support.</p>
          </div>
        </div>
      )}

      <div className="d-flex justify-content-between">
        <Link to="/orders" className="btn btn-outline-secondary">
          <i className="fas fa-arrow-left me-2"></i> Back to Orders
        </Link>
        <Link to="/" className="btn btn-primary">
          <i className="fas fa-shopping-bag me-2"></i> Continue Shopping
        </Link>
      </div>
    </div>
  );
};

OrderDetail.propTypes = {
  getOrder: PropTypes.func.isRequired,
  order: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  order: state.order
});

export default connect(mapStateToProps, { getOrder })(OrderDetail);
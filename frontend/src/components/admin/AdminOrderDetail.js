import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getOrder, updateOrderStatus, clearOrder } from '../../redux/actions/order';
import { setAlert } from '../../redux/actions/alert';

const AdminOrderDetail = ({ 
  getOrder, 
  updateOrderStatus, 
  clearOrder,
  setAlert,
  order: { order, loading }
}) => {
  const { id } = useParams();
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    getOrder(id);
    return () => clearOrder();
  }, [getOrder, clearOrder, id]);

  useEffect(() => {
    if (order) {
      setNewStatus(order.status);
    }
  }, [order]);

  const handleStatusUpdate = () => {
    if (newStatus) {
      updateOrderStatus(id, { status: newStatus });
      setAlert(`Order status updated to ${newStatus}`, 'success');
      setShowStatusModal(false);
    }
  };

  // Helper function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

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
    <div className="container-fluid mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="fas fa-clipboard-check me-2"></i> Order Details
        </h2>
        <div>
          <Link to="/admin/orders" className="btn btn-outline-secondary me-2">
            <i className="fas fa-arrow-left me-2"></i> Back to Orders
          </Link>
          <button 
            className="btn btn-primary"
            onClick={() => setShowStatusModal(true)}
          >
            <i className="fas fa-edit me-2"></i> Update Status
          </button>
        </div>
      </div>

      {/* Order Summary Card */}
      <div className="card mb-4">
        <div className="card-header bg-white">
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">Order #{order.id}</h4>
            <span className={`badge ${getStatusBadgeColor(order.status)}`}>
              {order.status}
            </span>
          </div>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-4 mb-3">
              <h5>Order Information</h5>
              <p className="mb-1"><strong>Order Date:</strong> {formatDate(order.createdAt)}</p>
              <p className="mb-1"><strong>Payment Method:</strong> {order.paymentMethod}</p>
              {order.updatedAt !== order.createdAt && (
                <p className="mb-1"><strong>Last Updated:</strong> {formatDate(order.updatedAt)}</p>
              )}
              <p className="mb-1"><strong>Order Total:</strong> {formatCurrency(order.total)}</p>
            </div>

            <div className="col-md-4 mb-3">
              <h5>Customer Information</h5>
              <p className="mb-1"><strong>Name:</strong> {order.user.name}</p>
              <p className="mb-1"><strong>Email:</strong> {order.user.email}</p>
              <p className="mb-1"><strong>User ID:</strong> {order.user.id}</p>
              <p className="mb-1"><strong>Account Created:</strong> {formatDate(order.user.createdAt)}</p>
            </div>

            <div className="col-md-4 mb-3">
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
        </div>
      </div>

      {/* Order Items Card */}
      <div className="card mb-4">
        <div className="card-header bg-white">
          <h4 className="mb-0">Order Items</h4>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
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
                    <td>{formatCurrency(item.price)}</td>
                    <td>{item.quantity}</td>
                    <td className="text-end">{formatCurrency(item.price * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="table-light">
                <tr>
                  <td colSpan="3" className="text-end"><strong>Subtotal</strong></td>
                  <td className="text-end">{formatCurrency(order.subtotal)}</td>
                </tr>
                <tr>
                  <td colSpan="3" className="text-end"><strong>Shipping</strong></td>
                  <td className="text-end">{formatCurrency(order.shippingCost)}</td>
                </tr>
                <tr>
                  <td colSpan="3" className="text-end"><strong>Tax</strong></td>
                  <td className="text-end">{formatCurrency(order.tax)}</td>
                </tr>
                <tr>
                  <td colSpan="3" className="text-end"><strong>Total</strong></td>
                  <td className="text-end"><strong>{formatCurrency(order.total)}</strong></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* Order Timeline Card */}
      <div className="card mb-4">
        <div className="card-header bg-white">
          <h4 className="mb-0">Order Timeline</h4>
        </div>
        <div className="card-body">
          <ul className="timeline">
            <li className="timeline-item">
              <div className="timeline-marker bg-success"></div>
              <div className="timeline-content">
                <h5 className="timeline-title">Order Placed</h5>
                <p className="timeline-text">{formatDate(order.createdAt)}</p>
              </div>
            </li>
            {order.status !== 'PENDING' && (
              <li className="timeline-item">
                <div className={`timeline-marker ${order.status === 'CANCELLED' ? 'bg-danger' : 'bg-info'}`}></div>
                <div className="timeline-content">
                  <h5 className="timeline-title">
                    {order.status === 'CANCELLED' ? 'Order Cancelled' : 'Processing Started'}
                  </h5>
                  <p className="timeline-text">{formatDate(order.updatedAt)}</p>
                </div>
              </li>
            )}
            {order.status === 'SHIPPED' && (
              <li className="timeline-item">
                <div className="timeline-marker bg-primary"></div>
                <div className="timeline-content">
                  <h5 className="timeline-title">Order Shipped</h5>
                  <p className="timeline-text">{formatDate(order.updatedAt)}</p>
                </div>
              </li>
            )}
            {order.status === 'DELIVERED' && (
              <li className="timeline-item">
                <div className="timeline-marker bg-success"></div>
                <div className="timeline-content">
                  <h5 className="timeline-title">Order Delivered</h5>
                  <p className="timeline-text">{formatDate(order.updatedAt)}</p>
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Status Update Modal */}
      {showStatusModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Update Order Status</h5>
                <button type="button" className="btn-close" onClick={() => setShowStatusModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Update status for Order <strong>#{order.id}</strong></p>
                <div className="mb-3">
                  <label htmlFor="orderStatus" className="form-label">Status</label>
                  <select
                    className="form-select"
                    id="orderStatus"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="PROCESSING">Processing</option>
                    <option value="SHIPPED">Shipped</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>
                <div className="alert alert-info">
                  <i className="fas fa-info-circle me-2"></i>
                  Changing order status will notify the customer via email.
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowStatusModal(false)}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleStatusUpdate}>Update Status</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .timeline {
          position: relative;
          padding-left: 30px;
          list-style: none;
        }
        .timeline-item {
          position: relative;
          padding-bottom: 1.5rem;
        }
        .timeline-item:last-child {
          padding-bottom: 0;
        }
        .timeline-marker {
          position: absolute;
          left: -30px;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          margin-top: 6px;
        }
        .timeline-item:not(:last-child):before {
          content: '';
          position: absolute;
          left: -23px;
          top: 24px;
          height: calc(100% - 24px);
          width: 2px;
          background-color: #e9ecef;
        }
      `}</style>
    </div>
  );
};

AdminOrderDetail.propTypes = {
  getOrder: PropTypes.func.isRequired,
  updateOrderStatus: PropTypes.func.isRequired,
  clearOrder: PropTypes.func.isRequired,
  setAlert: PropTypes.func.isRequired,
  order: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  order: state.order
});

export default connect(
  mapStateToProps, 
  { getOrder, updateOrderStatus, clearOrder, setAlert }
)(AdminOrderDetail);
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getAllOrders, updateOrderStatus, clearOrder } from '../../redux/actions/order';
import { setAlert } from '../../redux/actions/alert';

const AdminOrderList = ({ 
  getAllOrders, 
  updateOrderStatus, 
  clearOrder,
  setAlert,
  order: { orders, loading }
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  // Pagination settings
  const ordersPerPage = 10;
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [paginatedOrders, setPaginatedOrders] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    getAllOrders();
    return () => clearOrder();
  }, [getAllOrders, clearOrder]);

  useEffect(() => {
    if (!loading && orders) {
      // Filter orders based on search term and status
      let filtered = [...orders];
      
      if (searchTerm) {
        const search = searchTerm.toLowerCase();
        filtered = filtered.filter(order => 
          order.id.toString().includes(search) ||
          order.user.name.toLowerCase().includes(search) ||
          order.user.email.toLowerCase().includes(search)
        );
      }
      
      if (statusFilter) {
        filtered = filtered.filter(order => order.status === statusFilter);
      }
      
      // Sort orders
      filtered.sort((a, b) => {
        let comparison = 0;
        
        switch (sortBy) {
          case 'id':
            comparison = a.id - b.id;
            break;
          case 'total':
            comparison = a.total - b.total;
            break;
          case 'status':
            comparison = a.status.localeCompare(b.status);
            break;
          case 'createdAt':
          default:
            comparison = new Date(a.createdAt) - new Date(b.createdAt);
            break;
        }
        
        return sortOrder === 'asc' ? comparison : -comparison;
      });
      
      setFilteredOrders(filtered);
      
      // Calculate total pages
      const pages = Math.ceil(filtered.length / ordersPerPage);
      setTotalPages(pages || 1);
      
      // Get current orders for pagination
      const indexOfLastOrder = currentPage * ordersPerPage;
      const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
      setPaginatedOrders(filtered.slice(indexOfFirstOrder, indexOfLastOrder));
    }
  }, [orders, loading, searchTerm, statusFilter, sortBy, sortOrder, currentPage]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1); // Reset to first page on new search
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
    setCurrentPage(1); // Reset to first page on sort change
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const openStatusModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setShowStatusModal(true);
  };

  const handleStatusUpdate = () => {
    if (selectedOrder && newStatus) {
      updateOrderStatus(selectedOrder.id, { status: newStatus });
      setAlert(`Order #${selectedOrder.id} status updated to ${newStatus}`, 'success');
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
    return new Date(dateString).toLocaleDateString();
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

  // Helper function to render pagination
  const renderPagination = () => {
    const pages = [];

    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`}>
          <button 
            className="page-link" 
            onClick={() => handlePageChange(i)}
          >
            {i}
          </button>
        </li>
      );
    }

    return (
      <nav aria-label="Order pagination">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
          </li>
          {pages}
          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    );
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
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="fas fa-clipboard-list me-2"></i> Order Management
        </h2>
        <Link to="/admin/dashboard" className="btn btn-outline-secondary">
          <i className="fas fa-arrow-left me-2"></i> Back to Dashboard
        </Link>
      </div>

      {/* Search and Filter */}
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={handleSearch}>
            <div className="row g-3 align-items-center">
              <div className="col-md-4">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by order ID or customer..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button type="submit" className="btn btn-outline-secondary">
                    <i className="fas fa-search"></i>
                  </button>
                </div>
              </div>
              <div className="col-md-3">
                <select 
                  className="form-select" 
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="">All Statuses</option>
                  <option value="PENDING">Pending</option>
                  <option value="PROCESSING">Processing</option>
                  <option value="SHIPPED">Shipped</option>
                  <option value="DELIVERED">Delivered</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
              <div className="col-md-3">
                <select 
                  className="form-select" 
                  value={`${sortBy}-${sortOrder}`}
                  onChange={(e) => {
                    const [field, order] = e.target.value.split('-');
                    setSortBy(field);
                    setSortOrder(order);
                  }}
                >
                  <option value="createdAt-desc">Newest First</option>
                  <option value="createdAt-asc">Oldest First</option>
                  <option value="total-desc">Highest Amount</option>
                  <option value="total-asc">Lowest Amount</option>
                  <option value="status-asc">Status (A-Z)</option>
                  <option value="status-desc">Status (Z-A)</option>
                </select>
              </div>
              <div className="col-md-2 text-md-end">
                <span className="text-muted">
                  Showing {paginatedOrders.length} of {filteredOrders.length} orders
                </span>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Orders Table */}
      <div className="card mb-4">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th onClick={() => handleSort('id')} style={{ cursor: 'pointer' }}>
                    Order ID {sortBy === 'id' && (
                      <i className={`fas fa-sort-${sortOrder === 'asc' ? 'up' : 'down'} ms-1`}></i>
                    )}
                  </th>
                  <th>Customer</th>
                  <th onClick={() => handleSort('createdAt')} style={{ cursor: 'pointer' }}>
                    Date {sortBy === 'createdAt' && (
                      <i className={`fas fa-sort-${sortOrder === 'asc' ? 'up' : 'down'} ms-1`}></i>
                    )}
                  </th>
                  <th>Items</th>
                  <th onClick={() => handleSort('total')} style={{ cursor: 'pointer' }}>
                    Total {sortBy === 'total' && (
                      <i className={`fas fa-sort-${sortOrder === 'asc' ? 'up' : 'down'} ms-1`}></i>
                    )}
                  </th>
                  <th onClick={() => handleSort('status')} style={{ cursor: 'pointer' }}>
                    Status {sortBy === 'status' && (
                      <i className={`fas fa-sort-${sortOrder === 'asc' ? 'up' : 'down'} ms-1`}></i>
                    )}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedOrders.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      <p className="text-muted mb-0">No orders found</p>
                    </td>
                  </tr>
                ) : (
                  paginatedOrders.map(order => (
                    <tr key={order.id}>
                      <td>
                        <Link to={`/admin/orders/${order.id}`} className="text-decoration-none fw-bold">
                          #{order.id}
                        </Link>
                      </td>
                      <td>
                        <div>{order.user.name}</div>
                        <div className="small text-muted">{order.user.email}</div>
                      </td>
                      <td>{formatDate(order.createdAt)}</td>
                      <td>{order.orderItems.length}</td>
                      <td>{formatCurrency(order.total)}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group">
                          <Link to={`/admin/orders/${order.id}`} className="btn btn-sm btn-outline-primary">
                            <i className="fas fa-eye"></i>
                          </Link>
                          <button 
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => openStatusModal(order)}
                          >
                            <i className="fas fa-edit"></i> Status
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pagination */}
      {renderPagination()}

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
                <p>Update status for Order <strong>#{selectedOrder.id}</strong></p>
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
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowStatusModal(false)}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleStatusUpdate}>Update Status</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

AdminOrderList.propTypes = {
  getAllOrders: PropTypes.func.isRequired,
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
  { getAllOrders, updateOrderStatus, clearOrder, setAlert }
)(AdminOrderList);
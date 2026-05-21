import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getAllOrders } from '../../redux/actions/order';
import { getProducts } from '../../redux/actions/product';

const AdminDashboard = ({ 
  getAllOrders, 
  getProducts,
  order: { orders, loading: orderLoading },
  product: { products, loading: productLoading },
  auth: { user }
}) => {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalProducts: 0,
    lowStockProducts: 0
  });

  useEffect(() => {
    getAllOrders();
    getProducts();
  }, [getAllOrders, getProducts]);

  useEffect(() => {
    if (!orderLoading && !productLoading && orders && products) {
      // Calculate dashboard statistics
      const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
      const pendingOrders = orders.filter(order => 
        ['PENDING', 'PROCESSING', 'SHIPPED'].includes(order.status)
      ).length;
      const lowStockProducts = products.filter(product => product.stock < 10).length;

      setStats({
        totalSales,
        totalOrders: orders.length,
        pendingOrders,
        totalProducts: products.length,
        lowStockProducts
      });
    }
  }, [orders, products, orderLoading, productLoading]);

  // Helper function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Helper function to get recent orders
  const getRecentOrders = () => {
    if (!orders) return [];
    return [...orders]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  };

  // Helper function to get low stock products
  const getLowStockProducts = () => {
    if (!products) return [];
    return [...products]
      .filter(product => product.stock < 10)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 5);
  };

  if (orderLoading || productLoading) {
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
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <h2>
              <i className="fas fa-tachometer-alt me-2"></i> Admin Dashboard
            </h2>
            <div>
              <span className="me-3">Welcome, {user && user.name}</span>
              <Link to="/" className="btn btn-outline-secondary btn-sm">
                <i className="fas fa-store me-1"></i> View Store
              </Link>
            </div>
          </div>
          <hr />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card h-100 border-primary">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted">Total Sales</h6>
                  <h3>{formatCurrency(stats.totalSales)}</h3>
                </div>
                <div className="bg-primary bg-opacity-10 p-3 rounded">
                  <i className="fas fa-dollar-sign text-primary fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card h-100 border-success">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted">Total Orders</h6>
                  <h3>{stats.totalOrders}</h3>
                </div>
                <div className="bg-success bg-opacity-10 p-3 rounded">
                  <i className="fas fa-shopping-cart text-success fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card h-100 border-warning">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted">Pending Orders</h6>
                  <h3>{stats.pendingOrders}</h3>
                </div>
                <div className="bg-warning bg-opacity-10 p-3 rounded">
                  <i className="fas fa-clock text-warning fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card h-100 border-info">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted">Total Products</h6>
                  <h3>{stats.totalProducts}</h3>
                </div>
                <div className="bg-info bg-opacity-10 p-3 rounded">
                  <i className="fas fa-box text-info fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header bg-white">
              <h5 className="mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-3 mb-3">
                  <Link to="/admin/products/new" className="btn btn-outline-primary w-100 p-3">
                    <i className="fas fa-plus-circle mb-2 fa-2x"></i>
                    <div>Add New Product</div>
                  </Link>
                </div>
                <div className="col-md-3 mb-3">
                  <Link to="/admin/products" className="btn btn-outline-secondary w-100 p-3">
                    <i className="fas fa-boxes mb-2 fa-2x"></i>
                    <div>Manage Products</div>
                  </Link>
                </div>
                <div className="col-md-3 mb-3">
                  <Link to="/admin/orders" className="btn btn-outline-success w-100 p-3">
                    <i className="fas fa-clipboard-list mb-2 fa-2x"></i>
                    <div>Manage Orders</div>
                  </Link>
                </div>
                <div className="col-md-3 mb-3">
                  <Link to="/admin/users" className="btn btn-outline-info w-100 p-3">
                    <i className="fas fa-users mb-2 fa-2x"></i>
                    <div>Manage Users</div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders and Low Stock */}
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Recent Orders</h5>
              <Link to="/admin/orders" className="btn btn-sm btn-outline-primary">
                View All
              </Link>
            </div>
            <div className="card-body p-0">
              {getRecentOrders().length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted mb-0">No orders found</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Customer</th>
                        <th>Status</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getRecentOrders().map(order => (
                        <tr key={order.id}>
                          <td>
                            <Link to={`/admin/orders/${order.id}`} className="text-decoration-none">
                              #{order.id}
                            </Link>
                          </td>
                          <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td>{order.user.name}</td>
                          <td>
                            <span className={`badge ${order.status === 'DELIVERED' ? 'bg-success' : 
                              order.status === 'CANCELLED' ? 'bg-danger' : 
                              order.status === 'SHIPPED' ? 'bg-primary' : 
                              order.status === 'PROCESSING' ? 'bg-info' : 'bg-warning'}`}>
                              {order.status}
                            </span>
                          </td>
                          <td>{formatCurrency(order.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Low Stock Products</h5>
              <Link to="/admin/products" className="btn btn-sm btn-outline-primary">
                View All Products
              </Link>
            </div>
            <div className="card-body p-0">
              {getLowStockProducts().length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted mb-0">No low stock products</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getLowStockProducts().map(product => (
                        <tr key={product.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              {product.imageUrl && (
                                <img 
                                  src={product.imageUrl} 
                                  alt={product.title} 
                                  className="me-2" 
                                  style={{ width: '40px', height: '40px', objectFit: 'cover' }} 
                                />
                              )}
                              <div>{product.title}</div>
                            </div>
                          </td>
                          <td>{product.category ? product.category.name : 'N/A'}</td>
                          <td>{formatCurrency(product.price)}</td>
                          <td>
                            <span className={`badge ${product.stock === 0 ? 'bg-danger' : 'bg-warning'}`}>
                              {product.stock}
                            </span>
                          </td>
                          <td>
                            <Link to={`/admin/products/${product.id}/edit`} className="btn btn-sm btn-outline-secondary">
                              <i className="fas fa-edit"></i> Edit
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

AdminDashboard.propTypes = {
  getAllOrders: PropTypes.func.isRequired,
  getProducts: PropTypes.func.isRequired,
  order: PropTypes.object.isRequired,
  product: PropTypes.object.isRequired,
  auth: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  order: state.order,
  product: state.product,
  auth: state.auth
});

export default connect(mapStateToProps, { getAllOrders, getProducts })(AdminDashboard);
import React from 'react';
import { Navigate } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';

// Component for routes that require admin privileges
const AdminRoute = ({ 
  component: Component,
  auth: { isAuthenticated, loading, user }
}) => {
  if (loading) {
    return <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>;
  }
  
  if (!isAuthenticated || !user || user.role !== 'ROLE_ADMIN') {
    return <Navigate to="/" />;
  }
  
  return <Component />;
};

AdminRoute.propTypes = {
  auth: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  auth: state.auth
});

export default connect(mapStateToProps)(AdminRoute);
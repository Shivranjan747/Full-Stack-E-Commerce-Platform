import React from 'react';
import { Navigate } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';

// Component for routes that require authentication
const PrivateRoute = ({ 
  component: Component,
  auth: { isAuthenticated, loading }
}) => {
  if (loading) {
    return <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return <Component />;
};

PrivateRoute.propTypes = {
  auth: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  auth: state.auth
});

export default connect(mapStateToProps)(PrivateRoute);
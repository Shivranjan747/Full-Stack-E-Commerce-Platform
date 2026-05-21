import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loadUser } from './redux/actions/auth';
import { setAuthToken } from './utils/setAuthToken';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Alert from './components/layout/Alert';

// Auth Components
import Login from './components/auth/Login';
import Register from './components/auth/Register';

// Routing Components
import PrivateRoute from './components/routing/PrivateRoute';
import AdminRoute from './components/routing/AdminRoute';

// Main Components
import Home from './components/home/Home';
import ProductDetail from './components/product/ProductDetail';
import Cart from './components/cart/Cart';
import Checkout from './components/checkout/Checkout';

// Order Components
import OrderHistory from './components/order/OrderHistory';
import OrderDetail from './components/order/OrderDetail';

// Admin Components
import AdminDashboard from './components/admin/AdminDashboard';
import AdminProductList from './components/admin/AdminProductList';
import AdminProductForm from './components/admin/AdminProductForm';
import AdminOrderList from './components/admin/AdminOrderList';
import AdminOrderDetail from './components/admin/AdminOrderDetail';

// CSS
import './App.css';

// Check for token in localStorage
if (localStorage.token) {
  setAuthToken(localStorage.token);
}

const App = () => {
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <div className="app-container d-flex flex-column min-vh-100">
      <Navbar />
      <Alert />
      <main className="flex-grow-1">
        <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Private Routes */}
              <Route path="/checkout" element={
                <PrivateRoute>
                  <Checkout />
                </PrivateRoute>
              } />
              <Route path="/orders" element={
                <PrivateRoute>
                  <OrderHistory />
                </PrivateRoute>
              } />
              <Route path="/orders/:id" element={
                <PrivateRoute>
                  <OrderDetail />
                </PrivateRoute>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              } />
              <Route path="/admin/products" element={
                <AdminRoute>
                  <AdminProductList />
                </AdminRoute>
              } />
              <Route path="/admin/products/new" element={
                <AdminRoute>
                  <AdminProductForm />
                </AdminRoute>
              } />
              <Route path="/admin/products/:id/edit" element={
                <AdminRoute>
                  <AdminProductForm />
                </AdminRoute>
              } />
              <Route path="/admin/orders" element={
                <AdminRoute>
                  <AdminOrderList />
                </AdminRoute>
              } />
              <Route path="/admin/orders/:id" element={
                <AdminRoute>
                  <AdminOrderDetail />
                </AdminRoute>
              } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
import axios from 'axios';
import {
  GET_ORDERS,
  GET_ORDER,
  CREATE_ORDER,
  UPDATE_ORDER_STATUS,
  ORDER_ERROR,
  CLEAR_ORDER,
  CLEAR_CART
} from './types';

// Get user orders
export const getUserOrders = () => async dispatch => {
  try {
    const res = await axios.get('/api/orders');

    dispatch({
      type: GET_ORDERS,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: ORDER_ERROR,
      payload: err.response?.data?.message || 'Error fetching orders'
    });
  }
};

// Get all orders (Admin only)
export const getAllOrders = () => async dispatch => {
  try {
    const res = await axios.get('/api/admin/orders');

    dispatch({
      type: GET_ORDERS,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: ORDER_ERROR,
      payload: err.response?.data?.message || 'Error fetching orders'
    });
  }
};

// Get order by ID
export const getOrder = id => async dispatch => {
  try {
    const res = await axios.get(`/api/orders/${id}`);

    dispatch({
      type: GET_ORDER,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: ORDER_ERROR,
      payload: err.response?.data?.message || 'Error fetching order'
    });
  }
};

// Create new order (checkout)
export const createOrder = orderData => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const res = await axios.post('/api/orders/checkout', orderData, config);

    dispatch({
      type: CREATE_ORDER,
      payload: res.data
    });

    // Clear cart after successful order
    dispatch({
      type: CLEAR_CART
    });

    return res.data;
  } catch (err) {
    dispatch({
      type: ORDER_ERROR,
      payload: err.response?.data?.message || 'Error creating order'
    });
    throw err;
  }
};

// Update order status (Admin only)
export const updateOrderStatus = (id, status) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const body = JSON.stringify({ status });

    const res = await axios.put(`/api/admin/orders/${id}/status`, body, config);

    dispatch({
      type: UPDATE_ORDER_STATUS,
      payload: { id, status: res.data.status }
    });

    return res.data;
  } catch (err) {
    dispatch({
      type: ORDER_ERROR,
      payload: err.response?.data?.message || 'Error updating order status'
    });
    throw err;
  }
};

// Clear current order
export const clearOrder = () => dispatch => {
  dispatch({ type: CLEAR_ORDER });
};
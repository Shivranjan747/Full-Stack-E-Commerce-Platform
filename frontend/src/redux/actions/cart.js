import axios from 'axios';
import {
  GET_CART,
  ADD_TO_CART,
  UPDATE_CART_ITEM,
  REMOVE_FROM_CART,
  CLEAR_CART,
  CART_ERROR
} from './types';

// Get cart items
export const getCart = () => async dispatch => {
  try {
    const res = await axios.get('/api/cart');

    dispatch({
      type: GET_CART,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: CART_ERROR,
      payload: err.response?.data?.message || 'Error fetching cart'
    });
  }
};

// Add item to cart
export const addToCart = (productId, quantity) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const body = JSON.stringify({ productId, quantity });

    const res = await axios.post('/api/cart', body, config);

    dispatch({
      type: ADD_TO_CART,
      payload: res.data
    });

    return res.data;
  } catch (err) {
    dispatch({
      type: CART_ERROR,
      payload: err.response?.data?.message || 'Error adding item to cart'
    });
    throw err;
  }
};

// Update cart item quantity
export const updateCartItem = (itemId, quantity) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const body = JSON.stringify({ quantity });

    const res = await axios.put(`/api/cart/${itemId}`, body, config);

    dispatch({
      type: UPDATE_CART_ITEM,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: CART_ERROR,
      payload: err.response?.data?.message || 'Error updating cart item'
    });
  }
};

// Remove item from cart
export const removeFromCart = itemId => async dispatch => {
  try {
    await axios.delete(`/api/cart/${itemId}`);

    dispatch({
      type: REMOVE_FROM_CART,
      payload: itemId
    });
  } catch (err) {
    dispatch({
      type: CART_ERROR,
      payload: err.response?.data?.message || 'Error removing item from cart'
    });
  }
};

// Clear cart
export const clearCart = () => async dispatch => {
  try {
    await axios.delete('/api/cart');

    dispatch({
      type: CLEAR_CART
    });
  } catch (err) {
    dispatch({
      type: CART_ERROR,
      payload: err.response?.data?.message || 'Error clearing cart'
    });
  }
};
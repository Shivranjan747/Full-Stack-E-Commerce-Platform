import axios from 'axios';
import {
  GET_PRODUCTS,
  GET_PRODUCT,
  PRODUCT_ERROR,
  CLEAR_PRODUCT,
  CREATE_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT
} from './types';

// Get all products with optional filtering
export const getProducts = (page = 0, size = 8, category = '', minPrice = '', maxPrice = '', sort = 'id,asc') => async dispatch => {
  try {
    let url = `/api/products?page=${page}&size=${size}&sort=${sort}`;
    
    if (category) {
      url += `&category=${category}`;
    }
    
    if (minPrice) {
      url += `&minPrice=${minPrice}`;
    }
    
    if (maxPrice) {
      url += `&maxPrice=${maxPrice}`;
    }
    
    const res = await axios.get(url);

    dispatch({
      type: GET_PRODUCTS,
      payload: {
        products: res.data.content,
        currentPage: res.data.number,
        totalItems: res.data.totalElements,
        totalPages: res.data.totalPages
      }
    });
  } catch (err) {
    dispatch({
      type: PRODUCT_ERROR,
      payload: err.response?.data?.message || 'Error fetching products'
    });
  }
};

// Get product by ID
export const getProduct = id => async dispatch => {
  try {
    const res = await axios.get(`/api/products/${id}`);

    dispatch({
      type: GET_PRODUCT,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: PRODUCT_ERROR,
      payload: err.response?.data?.message || 'Error fetching product'
    });
  }
};

// Create new product (Admin only)
export const createProduct = formData => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    };

    const res = await axios.post('/api/admin/products', formData, config);

    dispatch({
      type: CREATE_PRODUCT,
      payload: res.data
    });

    return res.data;
  } catch (err) {
    dispatch({
      type: PRODUCT_ERROR,
      payload: err.response?.data?.message || 'Error creating product'
    });
    throw err;
  }
};

// Update product (Admin only)
export const updateProduct = (id, formData) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    };

    const res = await axios.put(`/api/admin/products/${id}`, formData, config);

    dispatch({
      type: UPDATE_PRODUCT,
      payload: res.data
    });

    return res.data;
  } catch (err) {
    dispatch({
      type: PRODUCT_ERROR,
      payload: err.response?.data?.message || 'Error updating product'
    });
    throw err;
  }
};

// Delete product (Admin only)
export const deleteProduct = id => async dispatch => {
  try {
    await axios.delete(`/api/admin/products/${id}`);

    dispatch({
      type: DELETE_PRODUCT,
      payload: id
    });
  } catch (err) {
    dispatch({
      type: PRODUCT_ERROR,
      payload: err.response?.data?.message || 'Error deleting product'
    });
  }
};

// Clear current product
export const clearProduct = () => dispatch => {
  dispatch({ type: CLEAR_PRODUCT });
};
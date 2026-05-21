import {
  GET_PRODUCTS,
  GET_PRODUCT,
  PRODUCT_ERROR,
  CLEAR_PRODUCT,
  CREATE_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT
} from '../actions/types';

const initialState = {
  products: [],
  product: null,
  loading: true,
  error: null,
  pagination: {
    currentPage: 0,
    totalItems: 0,
    totalPages: 0
  }
};

export default function(state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case GET_PRODUCTS:
      return {
        ...state,
        products: payload.products,
        pagination: {
          currentPage: payload.currentPage,
          totalItems: payload.totalItems,
          totalPages: payload.totalPages
        },
        loading: false
      };
    case GET_PRODUCT:
      return {
        ...state,
        product: payload,
        loading: false
      };
    case CREATE_PRODUCT:
      return {
        ...state,
        products: [payload, ...state.products],
        loading: false
      };
    case UPDATE_PRODUCT:
      return {
        ...state,
        products: state.products.map(product =>
          product.id === payload.id ? payload : product
        ),
        product: payload,
        loading: false
      };
    case DELETE_PRODUCT:
      return {
        ...state,
        products: state.products.filter(product => product.id !== payload),
        loading: false
      };
    case PRODUCT_ERROR:
      return {
        ...state,
        error: payload,
        loading: false
      };
    case CLEAR_PRODUCT:
      return {
        ...state,
        product: null,
        loading: false
      };
    default:
      return state;
  }
}
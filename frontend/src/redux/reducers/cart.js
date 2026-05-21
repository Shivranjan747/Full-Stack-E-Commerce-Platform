import {
  GET_CART,
  ADD_TO_CART,
  UPDATE_CART_ITEM,
  REMOVE_FROM_CART,
  CLEAR_CART,
  CART_ERROR
} from '../actions/types';

const initialState = {
  cartItems: [],
  total: 0,
  itemCount: 0,
  loading: true,
  error: null
};

export default function(state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case GET_CART:
      return {
        ...state,
        cartItems: payload,
        total: calculateTotal(payload),
        itemCount: payload.length,
        loading: false
      };
    case ADD_TO_CART:
      return {
        ...state,
        cartItems: updateCartItems(state.cartItems, payload),
        total: calculateTotal(updateCartItems(state.cartItems, payload)),
        itemCount: state.cartItems.find(item => item.id === payload.id) ? state.itemCount : state.itemCount + 1,
        loading: false
      };
    case UPDATE_CART_ITEM:
      return {
        ...state,
        cartItems: state.cartItems.map(item =>
          item.id === payload.id ? payload : item
        ),
        total: calculateTotal(state.cartItems.map(item =>
          item.id === payload.id ? payload : item
        )),
        loading: false
      };
    case REMOVE_FROM_CART:
      return {
        ...state,
        cartItems: state.cartItems.filter(item => item.id !== payload),
        total: calculateTotal(state.cartItems.filter(item => item.id !== payload)),
        itemCount: state.itemCount - 1,
        loading: false
      };
    case CLEAR_CART:
      return {
        ...state,
        cartItems: [],
        total: 0,
        itemCount: 0,
        loading: false
      };
    case CART_ERROR:
      return {
        ...state,
        error: payload,
        loading: false
      };
    default:
      return state;
  }
}

// Helper function to calculate total price
const calculateTotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);
};

// Helper function to update cart items
const updateCartItems = (cartItems, newItem) => {
  const existingItemIndex = cartItems.findIndex(item => item.id === newItem.id);
  
  if (existingItemIndex >= 0) {
    return cartItems.map(item =>
      item.id === newItem.id ? newItem : item
    );
  }
  
  return [...cartItems, newItem];
};
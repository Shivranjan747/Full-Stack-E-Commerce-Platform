import {
  GET_ORDERS,
  GET_ORDER,
  CREATE_ORDER,
  UPDATE_ORDER_STATUS,
  ORDER_ERROR,
  CLEAR_ORDER
} from '../actions/types';

const initialState = {
  orders: [],
  order: null,
  loading: true,
  error: null
};

export default function(state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case GET_ORDERS:
      return {
        ...state,
        orders: payload,
        loading: false
      };
    case GET_ORDER:
      return {
        ...state,
        order: payload,
        loading: false
      };
    case CREATE_ORDER:
      return {
        ...state,
        orders: [payload, ...state.orders],
        order: payload,
        loading: false
      };
    case UPDATE_ORDER_STATUS:
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === payload.id ? { ...order, status: payload.status } : order
        ),
        order: state.order && state.order.id === payload.id ? 
          { ...state.order, status: payload.status } : state.order,
        loading: false
      };
    case ORDER_ERROR:
      return {
        ...state,
        error: payload,
        loading: false
      };
    case CLEAR_ORDER:
      return {
        ...state,
        order: null,
        loading: false
      };
    default:
      return state;
  }
}
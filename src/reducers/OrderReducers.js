import {
  BUYNOWCREATEORDER,
  CANCELORDER,
  CREATEORDER,
  ORDER,
  ORDERBYID,
  REORDERCREATEORDER,
  RETURNORDER,
} from '../constants/Constants';

export function ORDERDATA(state = [], action) {
  switch (action.type) {
    case ORDER:
      return action.orderData;
    default:
      return state;
  }
}

export function ORDERBYIDDATA(state = '', action) {
  switch (action.type) {
    case ORDERBYID:
      return action.orderByIdData;
    default:
      return state;
  }
}

export function CREATEORDERDATA(state = '', action) {
  switch (action.type) {
    case CREATEORDER:
      return action.createOrderData;
    default:
      return state;
  }
}

export function BUYNOWCREATEORDERDATA(state = '', action) {
  switch (action.type) {
    case BUYNOWCREATEORDER:
      return action.buyNowCreateOrderData;
    default:
      return state;
  }
}

export function REORDERCREATEORDERDATA(state = '', action) {
  switch (action.type) {
    case REORDERCREATEORDER:
      return action.reorderCreateOrderData;
    default:
      return state;
  }
}

export function CANCELORDERDATA(state = '', action) {
  switch (action.type) {
    case CANCELORDER:
      return action.cancelOrderData;
    default:
      return state;
  }
}

export function RETURNORDERDATA(state = '', action) {
  switch (action.type) {
    case RETURNORDER:
      return action.returnOrderData;
    default:
      return state;
  }
}

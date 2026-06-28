import {
  ADDCART,
  BUYNOWCART,
  CART,
  CARTQTY,
  DELETECART,
  EMPTYCART,
  REORDERCART,
  SMARTBUY,
  UPDATECART,
} from '../constants/Constants';

export function CARTDATA(state = '', action) {
  switch (action.type) {
    case CART:
      return action.cartData;
    default:
      return state;
  }
}

export function ADDCARTDATA(state = '', action) {
  switch (action.type) {
    case ADDCART:
      return action.addCartData;
    default:
      return state;
  }
}

export function DELETECARTDATA(state = '', action) {
  switch (action.type) {
    case DELETECART:
      return action.deleteCartData;
    default:
      return state;
  }
}

export function UPDATECARTDATA(state = '', action) {
  switch (action.type) {
    case UPDATECART:
      return action.updateCartData;
    default:
      return state;
  }
}

export function SMARTBUYDATA(state = [], action) {
  switch (action.type) {
    case SMARTBUY:
      return action.smartBuyData;
    default:
      return state;
  }
}

export function EMPTYCARTDATA(state = '', action) {
  switch (action.type) {
    case EMPTYCART:
      return action.emptyCartData;
    default:
      return state;
  }
}

export function BUYNOWCARTDATA(state = '', action) {
  switch (action.type) {
    case BUYNOWCART:
      return action.buyNowCartData;
    default:
      return state;
  }
}

export function REORDERCARTDATA(state = '', action) {
  switch (action.type) {
    case REORDERCART:
      return action.reorderCartData;
    default:
      return state;
  }
}

export function CARTQTYDATA(state = 0, action) {
  switch (action.type) {
    case CARTQTY:
      return action.cartQtyData;
    default:
      return state;
  }
}

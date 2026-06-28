import { WISHLIST, ADDWISHLIST } from '../constants/Constants';

export function WISHLISTDATA(state = [], action) {
  switch (action.type) {
    case WISHLIST:
      return action.wishlistData;
    default:
      return state;
  }
}

export function ADDWISHLISTDATA(state = '', action) {
  switch (action.type) {
    case ADDWISHLIST:
      return action.addWishlistData;
    default:
      return state;
  }
}

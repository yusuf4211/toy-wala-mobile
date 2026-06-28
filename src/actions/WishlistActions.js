import { ADD_WISHLIST_URL, WISHLIST_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { WISHLIST, ADDWISHLIST } from '../constants/Constants';
import loaderData from './LoaderActions';
import { loadProductDetailsData } from './ProductActions';
import { HelperService } from '../HelperService/HelperService';

export function wishlistData(data) {
  return {
    type: WISHLIST,
    wishlistData: data,
  };
}

export function addWishlistData(data) {
  return {
    type: ADDWISHLIST,
    addWishlistData: data,
  };
}

export function loadWishlistData() {
  return async (dispatch) => {
    dispatch(loaderData(false));
    try {
      const obj = {};
      Axios.post(WISHLIST_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
           
         
            dispatch(wishlistData(res.message));
          } else {
            dispatch(wishlistData([]));
             
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadAddWishlistData(productId, comeFrom, slug) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        productId,
      };
      Axios.post(ADD_WISHLIST_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
             
           if(res.message=='Product favorite'){
              HelperService.showToast({ message: "Wishlist added successfully.", duration: 500, buttonText: "", })
            }
            else{
              HelperService.showToast({ message: "Wishlist removed successfully.", duration: 500, buttonText: "", })
            }


            if (comeFrom === 'pDetail') {
              dispatch(loadProductDetailsData(slug));
            } else {
              dispatch(loadWishlistData());
            }
            dispatch(addWishlistData(res));
          } else {
            dispatch(addWishlistData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

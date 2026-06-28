import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import {
  ADD_CART_URL,
  BUY_NOW_CART_URL,
  CART_URL,
  DELETE_CART_URL,
  EMPTY_CART_URL,
  REORDER_CART_URL,
  SMART_BUY_URL,
  UPDATE_CART_URL,
} from '../api/ApiConstants';
import Axios from '../api/Axios';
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
import Messages from '../constants/Messages';
import loaderData from './LoaderActions';

export function cartData(data) {
  return {
    type: CART,
    cartData: data,
  };
}

export function addCartData(data) {
  return {
    type: ADDCART,
    addCartData: data,
  };
}

export function deleteCartData(data) {
  return {
    type: DELETECART,
    deleteCartData: data,
  };
}

export function updateCartData(data) {
  return {
    type: UPDATECART,
    updateCartData: data,
  };
}

export function smartBuyData(data) {
  return {
    type: SMARTBUY,
    smartBuyData: data,
  };
}

export function emptyCartData(data) {
  return {
    type: EMPTYCART,
    emptyCartData: data,
  };
}

export function buyNowCartData(data) {
  return {
    type: BUYNOWCART,
    buyNowCartData: data,
  };
}

export function reorderCartData(data) {
  return {
    type: REORDERCART,
    reorderCartData: data,
  };
}

export function cartQtyData(data) {
  return {
    type: CARTQTY,
    cartQtyData: data,
  };
}

export function loadCartData(voucherCode) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        voucherCode,
      };
      Axios.post(CART_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.status === true) {
            dispatch(cartData(res));
            AsyncStorage.setItem(
              'tot_amount',
              JSON.stringify(res.cart_details.total)
            );
            dispatch(cartQtyData(res.products.length));
          } else {
            dispatch(cartData({}));
            AsyncStorage.setItem('tot_amount', '');
            dispatch(cartQtyData(0));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----cart always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadAddCartData(productId, quantity) {
  return async (dispatch) => {
    try {
      const obj = {
        productId,
        quantity,
      };
      Axios.post(ADD_CART_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            setTimeout(() => {
              Alert.alert(
                '',
                Messages.alert_texts.add_to_cart,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      dispatch(loadCartData(''));
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(addCartData(res));
          } else {
            if (res.message !== 'Unknown user ') {
              setTimeout(() => {
                Alert.alert(
                  '',
                  res.message,
                  [
                    {
                      text: 'OK',
                      onPress: () => {
                        console.log('ok pressed');
                      },
                    },
                  ],
                  { cancelable: false }
                );
              }, 500);
            }
            dispatch(addCartData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----add cart always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadDeleteCartData(productId) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        productId,
      };
      Axios.post(DELETE_CART_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.message === 'success') {
            dispatch(deleteCartData(res));
            dispatch(loadCartData(''));
          } else {
            dispatch(deleteCartData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----delete cart always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadUpdateCartData(productId, quantity) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        productId,
        quantity,
      };
      Axios.post(UPDATE_CART_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.message === 'success') {
            dispatch(updateCartData(res));
            dispatch(loadCartData(''));
          } else {
            dispatch(updateCartData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----update cart always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadSmartBuyData() {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {};
      Axios.post(SMART_BUY_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.status === true) {
            dispatch(smartBuyData(res.products));
            dispatch(loadCartData(''));
          } else {
            dispatch(smartBuyData([]));
            setTimeout(() => {
              Alert.alert(
                '',
                res.message,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      console.log('OK pressed');
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----smart buy always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadEmptyCartData() {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {};
      Axios.post(EMPTY_CART_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.status === true) {
            dispatch(emptyCartData(res));
            dispatch(loadCartData(''));
          } else {
            dispatch(emptyCartData(res));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----empty cart always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadBuyNowCartData(productId, voucherCode, quantity) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        productId,
        voucherCode,
        quantity,
      };
      Axios.post(BUY_NOW_CART_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.status === true) {
            dispatch(buyNowCartData(res));
            AsyncStorage.setItem(
              'tot_amount',
              JSON.stringify(res.cart_details.total)
            );
          } else {
            dispatch(buyNowCartData({}));
            AsyncStorage.setItem('tot_amount', '');
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----buy now cart always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadReorderCartData(orderId, voucherCode, navigation) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        orderId,
        voucherCode,
      };
      Axios.post(REORDER_CART_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.status === true) {
            dispatch(reorderCartData(res));
            AsyncStorage.setItem(
              'tot_amount',
              JSON.stringify(res.cart_details.total)
            );
            navigation.navigate('ReorderCheckoutScreen', {
              orderId,
            });
          } else {
            dispatch(reorderCartData({}));
            setTimeout(() => {
              Alert.alert(
                '',
                res.message,
                [
                  {
                    text: 'OK',
                    onPress: () => console.log('ok pressed'),
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            AsyncStorage.setItem('tot_amount', '');
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----reorder cart always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

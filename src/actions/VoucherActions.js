import { Alert } from 'react-native';
import { VALIDATE_VOUCHER_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { VOUCHER } from '../constants/Constants';
import Messages from '../constants/Messages';
import {
  loadBuyNowCartData,
  loadCartData,
  loadReorderCartData,
} from './CartActions';
import loaderData from './LoaderActions';

export function voucherData(data) {
  return {
    type: VOUCHER,
    voucherData: data,
  };
}

export function loadVoucherData(
  voucherTitle,
  comeFrom,
  productId,
  orderId,
  qty,
  category,
  product,
  amount
) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        voucherTitle,
        category,
        product,
        amount,
      };
      Axios.post(VALIDATE_VOUCHER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          dispatch(voucherData(res));
          if (res.discount !== '' && res.discount !== undefined) {
            if (comeFrom === 'cart') {
              setTimeout(() => {
                Alert.alert(
                  '',
                  Messages.alert_texts.apply_coupon,
                  [
                    {
                      text: 'OK',
                      onPress: () => {
                        dispatch(loadCartData(voucherTitle));
                      },
                    },
                  ],
                  { cancelable: false }
                );
              }, 500);
            } else if (comeFrom === 'buynowcart') {
              setTimeout(() => {
                Alert.alert(
                  '',
                  Messages.alert_texts.apply_coupon,
                  [
                    {
                      text: 'OK',
                      onPress: () => {
                        dispatch(
                          loadBuyNowCartData(productId, voucherTitle, qty)
                        );
                      },
                    },
                  ],
                  { cancelable: false }
                );
              }, 500);
            } else if (comeFrom === 'reorder') {
              setTimeout(() => {
                Alert.alert(
                  '',
                  Messages.alert_texts.apply_coupon,
                  [
                    {
                      text: 'OK',
                      onPress: () => {
                        dispatch(loadReorderCartData(orderId, voucherTitle));
                      },
                    },
                  ],
                  { cancelable: false }
                );
              }, 500);
            }
          }
          console.log(res);
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----validate voucher always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

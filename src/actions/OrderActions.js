import { Alert } from 'react-native';
import {
  CREATE_ORDER_URL,
  ORDER_URL,
  ORDER_BY_ID_URL,
  BUY_NOW_ORDER_URL,
  REORDER_URL,
  CANCEL_ORDER_URL,
  RETURN_ORDER_URL,
} from '../api/ApiConstants';
import Axios from '../api/Axios';
import {
  BUYNOWCREATEORDER,
  CANCELORDER,
  CREATEORDER,
  DELETEPRODUCT,
  ORDER,
  ORDERBYID,
  REORDERCREATEORDER,
  RETURNORDER,
} from '../constants/Constants';
import Messages from '../constants/Messages';
import loaderData from './LoaderActions';

export function orderData(data) {
  return {
    type: ORDER,
    orderData: data,
  };
}

export function orderByIdData(data) {
  return {
    type: ORDERBYID,
    orderByIdData: data,
  };
}

export function createOrderData(data) {
  return {
    type: CREATEORDER,
    createOrderData: data,
  };
}

export function buyNowCreateOrderData(data) {
  return {
    type: BUYNOWCREATEORDER,
    buyNowCreateOrderData: data,
  };
}

export function reorderCreateOrderData(data) {
  return {
    type: REORDERCREATEORDER,
    reorderCreateOrderData: data,
  };
}

export function cancelOrderData(data) {
  return {
    type: CANCELORDER,
    cancelOrderData: data,
  };
}

export function returnOrderData(data) {
  return {
    type: RETURNORDER,
    returnOrderData: data,
  };
}

export function loadOrderData() {
  return async (dispatch) => {
    dispatch(loaderData(false));
    try {
      const obj = {
        count: 0,
        limit: 1000,
        sortBy: {
          type: 'createdOn',
          order: -1,
        },
      };
      Axios.post(ORDER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(orderData(res.data.orders));
          } else {
            dispatch(orderData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load order always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadOrderByIdData(orderId) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(orderByIdData(''));
    try {
      const obj = {
        orderId,
      };
      Axios.post(ORDER_BY_ID_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(orderByIdData(res));
          } else {
            dispatch(orderByIdData(res));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load order by id always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadCreateOrderData(props, address, voucherCode, paymentType) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(createOrderData(''));
    try {
      const obj = {
        address,
        voucherCode,
        paymentType,
      };
      Axios.post(CREATE_ORDER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            setTimeout(() => {
              Alert.alert(
                `Your Order with OrderId: ${res.data.orderId} has been placed.`,
                Messages.alert_texts.invoice,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      props.navigation.goBack();
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(createOrderData(res));
          } else {
            dispatch(createOrderData(res));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----update order always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadBuyNowCreateOrderData(
  props,
  voucherCode,
  productId,
  quantity,
  address,
  paymentType
) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(buyNowCreateOrderData(''));
    try {
      const obj = {
        address,
        voucherCode,
        productId,
        quantity,
        paymentType,
      };
      Axios.post(BUY_NOW_ORDER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            setTimeout(() => {
              Alert.alert(
                `Your Order with OrderId: ${res.data.orderId} has been placed.`,
                Messages.alert_texts.invoice,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      props.navigation.goBack();
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(buyNowCreateOrderData(res));
          } else {
            dispatch(buyNowCreateOrderData(res));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----buy now create order always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadReorderCreateOrderData(
  props,
  voucherCode,
  orderId,
  address,
  paymentType
) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(reorderCreateOrderData(''));
    try {
      const obj = {
        address,
        voucherCode,
        orderId,
        paymentType,
      };
      Axios.post(REORDER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            setTimeout(() => {
              Alert.alert(
                `Your Order with OrderId: ${res.data.orderId} has been placed.`,
                Messages.alert_texts.invoice,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      props.navigation.goBack();
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(reorderCreateOrderData(res));
          } else {
            dispatch(reorderCreateOrderData(res));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----reorder create order always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadCancelOrderData(orderId) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(cancelOrderData(''));
    try {
      const obj = {
        orderId,
        isCancelled: true,
      };
      Axios.post(CANCEL_ORDER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(loadOrderData());
            dispatch(cancelOrderData(res));
          } else {
            dispatch(cancelOrderData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----cancel order always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadReturnOrderData(orderId, productId) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(returnOrderData(''));
    try {
      const obj = {
        orderId,
        productId,
        isReturn: true,
        returnStatus: 'requested',
      };
      Axios.post(RETURN_ORDER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(loadOrderByIdData(orderId));
            dispatch(returnOrderData(res));
          } else {
            dispatch(returnOrderData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----return order always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

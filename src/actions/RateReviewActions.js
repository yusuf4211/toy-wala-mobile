import { Alert } from 'react-native';
import { ADD_RATE_REVIEW_URL, RATE_REVIEW_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { ADDRATEREVIEW, RATEREVIEW } from '../constants/Constants';
import loaderData from './LoaderActions';
import { loadOrderByIdData } from './OrderActions';

export function rateReviewData(data) {
  return {
    type: RATEREVIEW,
    rateReviewData: data,
  };
}

export function addRateReviewData(data) {
  return {
    type: ADDRATEREVIEW,
    addRateReviewData: data,
  };
}

export function loadRateReviewData(slug, count) {
  return async (dispatch, getState) => {
    try {
      const obj = {
        slug,
        limit: 10,
        count,
        status: true,
      };
      Axios.post(RATE_REVIEW_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            // dispatch(rateReviewData(res.data.reviews));
            if (count !== 0) {
              let newArray = getState().RATEREVIEWDATA;
              dispatch(
                rateReviewData((newArray = newArray.concat(res.data.reviews)))
              );
            } else {
              dispatch(rateReviewData(res.data.reviews));
            }
          } else {
            dispatch(rateReviewData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load rate review always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadAddRateReviewData(productId, rating, review, orderId) {
  return async (dispatch) => {
    try {
      const obj = {
        productId,
        rating,
        review,
      };
      Axios.post(ADD_RATE_REVIEW_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            setTimeout(() => {
              Alert.alert(
                '',
                res.message,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      dispatch(loadOrderByIdData(orderId));
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(addRateReviewData(res));
          } else {
            dispatch(addRateReviewData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----add rate review always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

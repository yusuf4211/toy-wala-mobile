/* eslint-disable no-console */
import { BRAND_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { BRAND } from '../constants/Constants';
import loaderData from './LoaderActions';

export function brandData(data) {
  return {
    type: BRAND,
    brandData: data,
  };
}

export function loadBrandData() {
  return async (dispatch) => {
    dispatch(brandData([]));
    try {
      const obj = {};
      Axios.post(BRAND_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(brandData(res.data));
          } else {
            dispatch(brandData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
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

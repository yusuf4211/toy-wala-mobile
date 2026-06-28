import { BANNER_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { BANNER } from '../constants/Constants';
import loaderData from './LoaderActions';

export function bannerData(data) {
  return {
    type: BANNER,
    bannerData: data,
  };
}

export function loadBannerData() {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(bannerData([]));
    try {
      const obj = {
        filters: {
          typeId: 'O4FFLiVb',
        },
      };
      Axios.post(BANNER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(bannerData(res.data.banners));
          } else {
            dispatch(bannerData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----banner always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

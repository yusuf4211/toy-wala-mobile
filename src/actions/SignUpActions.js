/* eslint-disable no-console */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SIGNUP_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { SIGNUP } from '../constants/Constants';
import loaderData from './LoaderActions';
import { loginSuccessData } from './LoginActions';

export function signUpData(data) {
  return {
    type: SIGNUP,
    signUpData: data,
  };
}

export function loadSignUpData(
  username,
  firstname,
  lastname,
  email,
  number,
  password
) {
  return async (dispatch) => {
    try {
      const obj = {
        username,
        firstName: firstname,
        lastName: lastname,
        userEmail: email,
        mobile: number,
        password,
        gender: 'female',
        code: '+91',
        role: 'customer',
      };
      Axios.post(SIGNUP_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(signUpData(res));
            dispatch(loginSuccessData(res.success));
            AsyncStorage.setItem('loginStatus', 'false');
          } else {
            console.log(res.message);
            dispatch(signUpData(res));
            dispatch(loginSuccessData(res.success));
            AsyncStorage.setItem('loginStatus', 'false');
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

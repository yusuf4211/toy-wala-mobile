/* eslint-disable no-console */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { LOGIN_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { LOGIN, LOGINSUCCESS } from '../constants/Constants';
import Messages from '../constants/Messages';
import code401Data from './ErrorCodeActions';
import loaderData from './LoaderActions';

export function loginData(data) {
  return {
    type: LOGIN,
    loginData: data,
  };
}

export function loginSuccessData(data) {
  return {
    type: LOGINSUCCESS,
    loginSuccessData: data,
  };
}

export function loadLoginData(email, password, props) {
  return async (dispatch) => {
    dispatch(loginData(''));
    try {
      const obj = {
        loginId: email,
        password,
      };
      Axios.post(LOGIN_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(loginData(res));
            dispatch(loginSuccessData(res.success));
            dispatch(code401Data(0));
            if (res.data.profile.mobileVerified) {
              AsyncStorage.setItem('loginStatus', 'true');
              AsyncStorage.setItem('token', res.sessionId);
              AsyncStorage.setItem('userId', res.data.profile.userId);
              AsyncStorage.setItem('username', res.data.profile.username);
            } else {
              setTimeout(() => {
                Alert.alert(
                  '',
                  Messages.alert_texts.verify_num,
                  [
                    {
                      text: 'Cancel',
                      onPress: () => console.log('cancel pressed'),
                    },
                    {
                      text: 'OK',
                      onPress: () => {
                        props.navigation.navigate('EnterNumberScreen', {
                          comeFrom: 'signin',
                          temporaryMobile: res.data.profile.temporaryMobile,
                        });
                      },
                    },
                  ],
                  { cancelable: false }
                );
              }, 500);
              AsyncStorage.setItem('loginStatus', 'false');
              AsyncStorage.setItem('token', '');
              AsyncStorage.setItem('userId', '');
              AsyncStorage.setItem('username', '');
            }
          } else {
            console.log(res.message);
            dispatch(loginData(res));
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

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { SEND_LOGIN_OTP_URL, VERIFY_OTP_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { SENDLOGINOTP, VERIFYOTP } from '../constants/Constants';
import Messages from '../constants/Messages';
import loaderData from './LoaderActions';

export function verifyOtpData(data) {
  return {
    type: VERIFYOTP,
    verifyOtpData: data,
  };
}

export function sendLoginOtpData(data) {
  return {
    type: SENDLOGINOTP,
    sendLoginOtpData: data,
  };
}

export function loadVerifyOtpData(number, code) {
  return async (dispatch) => {
    try {
      const obj = {
        countryCode: '+91',
        mobileNumber: number,
        code,
      };
      Axios.post(VERIFY_OTP_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(verifyOtpData(res));
            AsyncStorage.setItem('loginStatus', JSON.stringify(res.success));
            AsyncStorage.setItem('token', res.sessionId);
            AsyncStorage.setItem('userId', res.data.profile.userId);
            AsyncStorage.setItem('username', res.data.profile.username);
          } else {
            console.log(res.message);
            dispatch(verifyOtpData(res));
            AsyncStorage.setItem('loginStatus', JSON.stringify(res.success));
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

export function loadSendLoginOtpData(number, props, comeFrom) {
  return async (dispatch) => {
    dispatch(sendLoginOtpData({}));
    try {
      const obj = {
        countryCode: '+91',
        mobileNumber: number,
      };
      Axios.post(SEND_LOGIN_OTP_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(sendLoginOtpData(res));
            AsyncStorage.setItem('loginStatus', JSON.stringify('false'));
            setTimeout(() => {
              Alert.alert(
                '',
                Messages.alert_texts.otp_sent,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      props.navigation.navigate('VerifyOTPScreen', {
                        number,
                        // comeFrom: 'signin',
                        comeFrom,
                      });
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
          } else {
            console.log(res.message);
            dispatch(sendLoginOtpData(res));
            AsyncStorage.setItem('loginStatus', JSON.stringify('false'));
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

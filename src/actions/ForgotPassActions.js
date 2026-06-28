import { Alert } from 'react-native';
import { FORGOT_PASS_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { FORGOTPASS } from '../constants/Constants';
import loaderData from './LoaderActions';

export function forgotPassData(data) {
  return {
    type: FORGOTPASS,
    forgotPassData: data,
  };
}

export function loadForgotPassData(email, props) {
  return async (dispatch) => {
    dispatch(forgotPassData(''));
    try {
      const obj = {
        email,
      };
      Axios.post(FORGOT_PASS_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(forgotPassData(res));
            setTimeout(() => {
              Alert.alert(
                '',
                `A reset link has been sent to ${email}`,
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
          } else {
            console.log(res.message);
            dispatch(forgotPassData(res));
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----forgot pass always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

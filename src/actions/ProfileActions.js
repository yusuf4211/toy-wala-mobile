import { Alert } from 'react-native';
import {
  PROFILE_URL,
  RESET_PASS_URL,
  UPDATE_PROFILE_URL,
  UPDATE_PROFILE_NUMBER_URL,
  UPDATE_PROFILE_NUMBER_CODE_URL,
  UPDATE_USERNAME_URL,
} from '../api/ApiConstants';
import Axios from '../api/Axios';
import {
  PROFILE,
  RESETPASS,
  UPDATEPROFILE,
  UPDATEPROFILENUMBER,
  UPDATEPROFILENUMBERCODE,
  UPDATEUSERNAME,
} from '../constants/Constants';
import loaderData from './LoaderActions';
import { loadLogoutData } from './LogoutActions';

export function profileData(data) {
  return {
    type: PROFILE,
    profileData: data,
  };
}

export function updateProfileData(data) {
  return {
    type: UPDATEPROFILE,
    updateProfileData: data,
  };
}

export function resetPassData(data) {
  return {
    type: RESETPASS,
    resetPassData: data,
  };
}

export function updateProfileNumberData(data) {
  return {
    type: UPDATEPROFILENUMBER,
    updateProfileNumberData: data,
  };
}

export function updateProfileNumberCodeData(data) {
  return {
    type: UPDATEPROFILENUMBERCODE,
    updateProfileNumberCodeData: data,
  };
}

export function updateUsernameData(data) {
  return {
    type: UPDATEUSERNAME,
    updateUsernameData: data,
  };
}

export function loadProfileData() {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {};
      Axios.get(PROFILE_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(profileData(res));
          } else {
            dispatch(profileData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----profile always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadUpdateProfileData(name, bio, gender, props) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        firstName: name,
        lastName: '',
        bio,
        gender,
      };
      Axios.post(UPDATE_PROFILE_URL, obj)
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
                      props.navigation.goBack();
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(updateProfileData(res));
          } else {
            dispatch(updateProfileData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----update profile always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadResetPassData(oldPassword, password, props) {
  return async (dispatch) => {
    try {
      const obj = {
        oldPassword,
        password,
      };
      Axios.post(RESET_PASS_URL, obj)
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
                      dispatch(loadLogoutData(props.navigation, 'logout'));
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(resetPassData(res));
          } else {
            dispatch(resetPassData(res));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----reset pass always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadUpdateProfileNumberData(number, props, comeFrom) {
  return async (dispatch) => {
    try {
      const obj = {
        countryCode: '+91',
        mobileNumber: number,
      };
      Axios.post(UPDATE_PROFILE_NUMBER_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(updateProfileNumberData(res));
            props.navigation.replace('VerifyOTPScreen', { number, comeFrom });
          } else {
            console.log(res.message);
            dispatch(updateProfileNumberData(res));
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----update profile number always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadUpdateProfileNumberCodeData(code, props) {
  return async (dispatch) => {
    try {
      const obj = {
        code,
      };
      Axios.post(UPDATE_PROFILE_NUMBER_CODE_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(updateProfileNumberCodeData(res));
            props.navigation.goBack();
          } else {
            console.log(res.message);
            dispatch(updateProfileNumberCodeData(res));
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----update profile number code always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadUpdateUsernameData(username) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        username,
      };
      Axios.post(UPDATE_USERNAME_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(updateUsernameData(res));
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
          } else {
            console.log(res.message);
            dispatch(updateUsernameData(res));
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----update username always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

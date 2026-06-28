import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native';
import { LOGOUT } from '../constants/Constants';
import tabData from './BottomTabBarActions';
import code401Data from './ErrorCodeActions';
import loaderData from './LoaderActions';
import { loginData, loginSuccessData } from './LoginActions';

export function logoutData(data) {
  return {
    type: LOGOUT,
    logoutData: data,
  };
}

export function loadLogoutData(navigation, comeFrom) {
  return async (dispatch) => {
    AsyncStorage.clear();
    AsyncStorage.setItem('loginStatus', 'false');
    AsyncStorage.setItem('token', '');
    AsyncStorage.setItem('userId', '');
    AsyncStorage.setItem('username', '');
    dispatch(loaderData(false));
    dispatch(loginSuccessData(false));
    dispatch(loginData(''));
    if (comeFrom === 'logout') {
      dispatch(code401Data(0));
    }
    dispatch(tabData(1));
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{ name: 'OnboardingScreen' }],
      })
    );
  };
}

export function loadSkipData(navigation) {
  return async (dispatch) => {
    AsyncStorage.clear();
    AsyncStorage.setItem('loginStatus', 'false');
    AsyncStorage.setItem('token', '');
    AsyncStorage.setItem('userId', '');
    AsyncStorage.setItem('username', '');
    dispatch(loaderData(false));
    dispatch(loginSuccessData(false));
    dispatch(loginData(''));
    dispatch(tabData(1));
    navigation.navigate('DrawerNavigatorScreen');
  };
}

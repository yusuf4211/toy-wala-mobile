import { LOGIN, LOGINSUCCESS } from '../constants/Constants';

export function LOGINDATA(state = '', action) {
  switch (action.type) {
    case LOGIN:
      return action.loginData;
    default:
      return state;
  }
}

export function LOGINSUCCESSDATA(state = false, action) {
  switch (action.type) {
    case LOGINSUCCESS:
      return action.loginSuccessData;
    default:
      return state;
  }
}

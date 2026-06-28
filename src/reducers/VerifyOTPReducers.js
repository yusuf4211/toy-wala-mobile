import { SENDLOGINOTP, VERIFYOTP } from '../constants/Constants';

export function VERIFYOTPDATA(state = '', action) {
  switch (action.type) {
    case VERIFYOTP:
      return action.verifyOtpData;
    default:
      return state;
  }
}

export function SENDLOGINOTPDATA(state = '', action) {
  switch (action.type) {
    case SENDLOGINOTP:
      return action.sendLoginOtpData;
    default:
      return state;
  }
}

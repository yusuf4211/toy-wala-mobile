import { FORGOTPASS } from '../constants/Constants';

export default function FORGOTPASSDATA(state = '', action) {
  switch (action.type) {
    case FORGOTPASS:
      return action.forgotPassData;
    default:
      return state;
  }
}

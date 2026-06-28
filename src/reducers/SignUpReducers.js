import { SIGNUP } from '../constants/Constants';

export default function SIGNUPDATA(state = {}, action) {
  switch (action.type) {
    case SIGNUP:
      return action.signUpData;
    default:
      return state;
  }
}

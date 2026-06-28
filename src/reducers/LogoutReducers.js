import { LOGOUT } from '../constants/Constants';

export default function LOGOUTDATA(state = [], action) {
  switch (action.type) {
    case LOGOUT:
      return { ...state, logoutData: action.logoutData };
    default:
      return state;
  }
}

import { CONTACTUS } from '../constants/Constants';

export default function CONTACTUSDATA(state = '', action) {
  switch (action.type) {
    case CONTACTUS:
      return action.contactusData;
    default:
      return state;
  }
}

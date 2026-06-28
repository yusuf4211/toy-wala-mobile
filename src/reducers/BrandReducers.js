import { BRAND } from '../constants/Constants';

export default function BRANDDATA(state = [], action) {
  switch (action.type) {
    case BRAND:
      return action.brandData;
    default:
      return state;
  }
}

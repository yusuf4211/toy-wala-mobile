import { BANNER } from '../constants/Constants';

export default function BANNERDATA(state = [], action) {
  switch (action.type) {
    case BANNER:
      return action.bannerData;
    default:
      return state;
  }
}

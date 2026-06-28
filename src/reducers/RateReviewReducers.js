import { ADDRATEREVIEW, RATEREVIEW } from '../constants/Constants';

export function RATEREVIEWDATA(state = [], action) {
  switch (action.type) {
    case RATEREVIEW:
      return action.rateReviewData;
    default:
      return state;
  }
}

export function ADDRATEREVIEWDATA(state = '', action) {
  switch (action.type) {
    case ADDRATEREVIEW:
      return action.addRateReviewData;
    default:
      return state;
  }
}

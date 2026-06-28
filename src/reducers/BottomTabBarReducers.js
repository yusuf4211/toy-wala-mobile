import { TABVALUE } from '../constants/Constants';

export default function TABDATA(state = 1, action) {
  switch (action.type) {
    case TABVALUE:
      return action.tabData;
    default:
      return state;
  }
}

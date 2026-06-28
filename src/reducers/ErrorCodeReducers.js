import { CODE401 } from '../constants/Constants';

export default function CODE401DATA(state = 0, action) {
  switch (action.type) {
    case CODE401:
      return action.code401Data;
    default:
      return state;
  }
}

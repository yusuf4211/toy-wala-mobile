import { LOADER } from '../constants/Constants';

export default function LOADERDATA(state = false, action) {
  switch (action.type) {
    case LOADER:
      return action.loaderData;
    default:
      return state;
  }
}

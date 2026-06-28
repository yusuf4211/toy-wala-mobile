import { VOUCHER } from '../constants/Constants';

export default function VOUCHERDATA(state = '', action) {
  switch (action.type) {
    case VOUCHER:
      return action.voucherData;
    default:
      return state;
  }
}

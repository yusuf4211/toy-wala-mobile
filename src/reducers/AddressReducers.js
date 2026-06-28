import {
  ADDADDRESS,
  ADDRESS,
  DELETEADDRESS,
  UPDATEADDRESS,
} from '../constants/Constants';

export function ADDRESSDATA(state = [], action) {
  switch (action.type) {
    case ADDRESS:
      return action.addressData;
    default:
      return state;
  }
}

export function ADDADDRESSDATA(state = '', action) {
  switch (action.type) {
    case ADDADDRESS:
      return action.addAddressData;
    default:
      return state;
  }
}

export function DELETEADDRESSDATA(state = '', action) {
  switch (action.type) {
    case DELETEADDRESS:
      return action.deleteAddressData;
    default:
      return state;
  }
}

export function UPDATEADDRESSDATA(state = '', action) {
  switch (action.type) {
    case UPDATEADDRESS:
      return action.updateAddressData;
    default:
      return state;
  }
}

import { Alert } from 'react-native';
import {
  ADDRESS_URL,
  ADD_ADDRESS_URL,
  DELETE_ADDRESS_URL,
  UPDATE_ADDRESS_URL,
} from '../api/ApiConstants';
import Axios from '../api/Axios';
import {
  ADDADDRESS,
  ADDRESS,
  DELETEADDRESS,
  UPDATEADDRESS,
} from '../constants/Constants';
import loaderData from './LoaderActions';

export function addressData(data) {
  return {
    type: ADDRESS,
    addressData: data,
  };
}

export function addAddressData(data) {
  return {
    type: ADDADDRESS,
    addAddressData: data,
  };
}

export function deleteAddressData(data) {
  return {
    type: DELETEADDRESS,
    deleteAddressData: data,
  };
}

export function updateAddressData(data) {
  return {
    type: UPDATEADDRESS,
    updateAddressData: data,
  };
}

export function loadAddressData() {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {};
      Axios.post(ADDRESS_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(addressData(res.message.addresses1));
          } else {
            dispatch(addressData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----address always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadAddAddressData(
  firstName,
  lastName,
  mobile,
  area,
  landmark,
  pincode,
  country,
  state,
  city,
  type,
  props
) {
  return async (dispatch) => {
    try {
      const obj = {
        firstName,
        lastName,
        mobile,
        area,
        landmark,
        pincode,
        country,
        state,
        city,
        type,
        countryCode: '+91',
      };
      Axios.post(ADD_ADDRESS_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            setTimeout(() => {
              Alert.alert(
                '',
                res.message,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      props.navigation.goBack();
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(addAddressData(res));
          } else {
            dispatch(addAddressData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----add address always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadDeleteAddressData(addressId) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    try {
      const obj = {
        addressId,
      };
      Axios.post(DELETE_ADDRESS_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            setTimeout(() => {
              Alert.alert(
                '',
                res.message,
                [
                  {
                    text: 'Cancel',
                    onPress: () => console.log('cancel pressed'),
                  },
                  {
                    text: 'OK',
                    onPress: () => {
                      dispatch(loadAddressData());
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(deleteAddressData(res));
          } else {
            dispatch(deleteAddressData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----delete address always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadUpdateAddressData(
  firstName,
  lastName,
  mobile,
  area,
  landmark,
  pincode,
  country,
  state,
  city,
  type,
  props,
  addressId
) {
  return async (dispatch) => {
    try {
      const obj = {
        firstName,
        lastName,
        mobile,
        area,
        landmark,
        pincode,
        country,
        state,
        city,
        type,
        countryCode: '+91',
        addressId,
      };
      Axios.post(UPDATE_ADDRESS_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            setTimeout(() => {
              Alert.alert(
                '',
                res.message,
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      props.navigation.goBack();
                    },
                  },
                ],
                { cancelable: false }
              );
            }, 500);
            dispatch(updateAddressData(res));
          } else {
            dispatch(updateAddressData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----update address always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

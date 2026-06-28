import {
  PROFILE,
  RESETPASS,
  UPDATEPROFILE,
  UPDATEPROFILENUMBER,
  UPDATEPROFILENUMBERCODE,
  UPDATEUSERNAME,
} from '../constants/Constants';

export function PROFILEDATA(state = '', action) {
  switch (action.type) {
    case PROFILE:
      return action.profileData;
    default:
      return state;
  }
}

export function UPDATEPROFILEDATA(state = '', action) {
  switch (action.type) {
    case UPDATEPROFILE:
      return action.updateProfileData;
    default:
      return state;
  }
}

export function RESETPASSDATA(state = '', action) {
  switch (action.type) {
    case RESETPASS:
      return action.resetPassData;
    default:
      return state;
  }
}

export function UPDATEPROFILENUMBERDATA(state = '', action) {
  switch (action.type) {
    case UPDATEPROFILENUMBER:
      return action.updateProfileNumberData;
    default:
      return state;
  }
}

export function UPDATEPROFILENUMBERCODEDATA(state = '', action) {
  switch (action.type) {
    case UPDATEPROFILENUMBERCODE:
      return action.updateProfileNumberCodeData;
    default:
      return state;
  }
}

export function UPDATEUSERNAMEDATA(state = '', action) {
  switch (action.type) {
    case UPDATEUSERNAME:
      return action.updateUsernameData;
    default:
      return state;
  }
}

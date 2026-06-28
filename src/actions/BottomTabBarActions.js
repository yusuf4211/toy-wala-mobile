import { TABVALUE } from '../constants/Constants';

export default function tabData(data) {
  return {
    type: TABVALUE,
    tabData: data,
  };
}

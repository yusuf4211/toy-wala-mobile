import { CODE401 } from '../constants/Constants';

export default function code401Data(data) {
  return {
    type: CODE401,
    code401Data: data,
  };
}

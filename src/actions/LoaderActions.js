import { LOADER } from '../constants/Constants';

export default function loaderData(data) {
  return {
    type: LOADER,
    loaderData: data,
  };
}

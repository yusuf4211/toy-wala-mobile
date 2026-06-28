/* eslint-disable no-param-reassign */
/* eslint-disable no-console */
/* eslint-disable func-names */
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import code401Data from '../actions/ErrorCodeActions';
import Store from '../store/Store';
import { BASE_URL } from './ApiConstants';

const { dispatch } = Store;

const Axios = axios.create({
  baseURL: BASE_URL,
  transformResponse: [
    function (data) {
      // Do whatever you want to transform the data
      return data;
    },
  ],
});
// Add a request interceptor
Axios.interceptors.request.use(
  async (config) => {
    // Do something before request is sent
    const accessToken = await AsyncStorage.getItem('token');
    config.headers.Authorization = `token ${accessToken}`;
    // config.headers.Authorization =
    //   'token ';
    return config;
  },
  (error) =>
    // Do something with request error
    Promise.reject(error)
);
// Add a response interceptor
Axios.interceptors.response.use(
  async (response) => {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    const accessToken = await AsyncStorage.getItem('token');
    if (JSON.parse(response.data).code === 404) {
      console.log(`response :${JSON.parse(response.data).message}`);
    } else if (JSON.parse(response.data).code === 401) {
      if (accessToken === '' || accessToken === null) {
        dispatch(code401Data(1));
      } else {
        dispatch(code401Data(JSON.parse(response.data).code));
      }
      console.log(`response :${JSON.parse(response.data).message}`);
    }
    return response;
  },
  (error) =>
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    Promise.reject(error)
);
export default Axios;

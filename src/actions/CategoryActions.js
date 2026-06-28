/* eslint-disable no-console */
import { CATEGORY_URL, SUB_CATEGORY_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { CATEGORY, SUBCATEGORY, CATEGORYNAME } from '../constants/Constants';
import { loadBannerData } from './BannerActions';
import loaderData from './LoaderActions';

export function categoryData(data) {
  return {
    type: CATEGORY,
    categoryData: data,
  };
}

export function subCategoryData(data) {
  return {
    type: SUBCATEGORY,
    subCategoryData: data,
  };
}

export function catNameData(data) {
  return {
    type: CATEGORYNAME,
    catNameData: data,
  };
}

export function loadCategoryData() {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(categoryData([]));
    try {
      const obj = {
        count: 0,
        limit: 30,
        filters: {
          type: 'category',
        },
        sortBy: {
          type: 'createdOn',
          order: -1,
        },
      };
      Axios.post(CATEGORY_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success) {
            dispatch(loadBannerData());
            dispatch(categoryData(res.data.categories));
          } else {
            dispatch(categoryData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadSubcategoryData(slug) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(subCategoryData([]));
    dispatch(catNameData(''));
    try {
      const obj = {
        slug,
      };
      Axios.post(SUB_CATEGORY_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(catNameData(res.data.category.name));
            dispatch(subCategoryData(res.data.category.childCategories));
          } else {
            dispatch(catNameData(''));
            dispatch(subCategoryData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

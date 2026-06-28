/* eslint-disable no-underscore-dangle */
/* eslint-disable no-plusplus */
/* eslint-disable no-param-reassign */
/* eslint-disable no-console */
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  PRODUCT_URL,
  PRODUCT_DETAILS_URL,
  SIMILAR_PRODUCT_URL,
  MULTIPLE_PRODUCTS_URL,
  PRODUCT_LIMIT,
} from '../api/ApiConstants';
import Axios from '../api/Axios';
import {
  LASTVIEWED,
  PRODUCT,
  PRODUCTBYOFFERS,
  PRODUCTBYSOLD,
  PRODUCTBYVIEWS,
  PRODUCTDETAILS,
  SIMILARPRODUCTS,
  TOTALPRODUCT,
  VARIANT,
} from '../constants/Constants';
import loaderData from './LoaderActions';

export function productData(data) {
  return {
    type: PRODUCT,
    productData: data,
  };
}

export function productByViewsData(data) {
  return {
    type: PRODUCTBYVIEWS,
    productByViewsData: data,
  };
}

export function productBySoldData(data) {
  return {
    type: PRODUCTBYSOLD,
    productBySoldData: data,
  };
}

export function productByOffersData(data) {
  return {
    type: PRODUCTBYOFFERS,
    productByOffersData: data,
  };
}

export function productDetailsdata(data) {
  return {
    type: PRODUCTDETAILS,
    productDetailsdata: data,
  };
}

export function similarProductsdata(data) {
  return {
    type: SIMILARPRODUCTS,
    similarProductsdata: data,
  };
}

export function lastViewedProductdata(data) {
  return {
    type: LASTVIEWED,
    lastViewedProductdata: data,
  };
}

export function totalProductData(data) {
  return {
    type: TOTALPRODUCT,
    totalProductData: data,
  };
}

export function variantData(data) {
  return {
    type: VARIANT,
    variantData: data,
  };
}

export function loadProductData(
  catSlug,
  subCatSlug,
  min,
  max,
  type,
  order,
  count,
  ageGroup
) {
  return async (dispatch, getState) => {
    let range = null;
    if (min === null && max === null) {
      range = null;
    } else {
      range = { price: { min, max } };
    }
    try {
      const obj = {
        count,
        limit: PRODUCT_LIMIT,
        field: 'max',
        filters: {
          'category.category.slug': catSlug,
          'category.sub1.slug': subCatSlug,
          range,
          ageGroup,
        },
        sortBy: {
          type,
          order,
        },
      };
      console.log(`product object : ${JSON.stringify(obj)}`);
      Axios.post(PRODUCT_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            // dispatch(productData(res.data.products));
            dispatch(totalProductData(res.data.total));
            if (count !== 0) {
              let newArray = getState().PRODUCTDATA;
              dispatch(
                productData((newArray = newArray.concat(res.data.products)))
              );
            } else {
              dispatch(productData(res.data.products));
            }
          } else {
            dispatch(productData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load product always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadProductByViewsData(type) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(productByViewsData([]));
    try {
      const obj = {
        sortBy: {
          type,
          order: -1,
        },
      };
      Axios.post(PRODUCT_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productByViewsData(res.data.products));
          } else {
            dispatch(productByViewsData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load product by views always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadProductBySoldData(type) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(productBySoldData([]));
    try {
      const obj = {
        sortBy: {
          type,
          order: -1,
        },
      };
      Axios.post(PRODUCT_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productBySoldData(res.data.products));
          } else {
            dispatch(productBySoldData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load product by sold always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadProductByOffersData(type) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(productByOffersData([]));
    try {
      const obj = {
        sortBy: {
          type,
          order: -1,
        },
      };
      Axios.post(PRODUCT_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productByOffersData(res.data.products));
          } else {
            dispatch(productByOffersData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load product by offers always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

function mapVariantFromResponse(response) {
  return response.data.availableVariants
    .map((v) =>
      v.selectedVariant.variant.map((e) => ({
        name: e.parentVariant.variantName,
        label: e.value,
        slug: v.slug,
      }))
    )
    .flat();
}

function partitionByName(variantArray) {
  const obj = {};
  variantArray.forEach((e) => {
    if (obj[e.name] === undefined) {
      obj[e.name] = [];
    }
    obj[e.name].push({
      label: e.label,
      slug: e.slug,
    });
  });

  return obj;
}

function _checkIfExist(array, obj) {
  if (array.length > 0) {
    return array.findIndex((e) => e.label === obj.label) !== -1;
  }

  return false;
}

function _getUnduplicated(arr, slug) {
  if (arr.length > 0) {
    let idx = arr.findIndex(
      (e) => e.slug.trim().toLowerCase() === slug.trim().toLowerCase()
    );
    if (idx === -1) {
      idx = 0;
    }
    const preseveredEntry = arr.splice(idx, 1);
    arr
      .filter((e) => e.slug !== slug)
      .forEach((e) => {
        if (!_checkIfExist(preseveredEntry, e)) {
          preseveredEntry.push(e);
        }
      });
    return preseveredEntry;
  }
  return arr;
}

function deDuplicate(obj, slug) {
  const finalObj = {};

  Object.keys(obj).forEach((k) => {
    finalObj[k] = _getUnduplicated(obj[k], slug);
  });

  return finalObj;
}

export function loadProductDetailsData(slug) {
  return async (dispatch) => {
    // dispatch(productDetailsdata(''));
    const userId = await AsyncStorage.getItem('userId');
    let userIdVal = '';
    if (userId !== '') {
      userIdVal = userId;
    } else {
      userIdVal = null;
    }
    dispatch(loaderData(true));
    try {
      const obj = {
        slug,
        userId: userIdVal,
      };
      Axios.post(PRODUCT_DETAILS_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productDetailsdata(res));

            console.log(
              `group by name array : ${JSON.stringify(
                deDuplicate(partitionByName(mapVariantFromResponse(res)), slug)
              )}`
            );
            dispatch(
              variantData(
                deDuplicate(partitionByName(mapVariantFromResponse(res)), slug)
              )
            );
          } else {
            dispatch(productDetailsdata({}));
            dispatch(variantData(''));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load product details always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadSimilarProductData(slug) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(similarProductsdata([]));
    try {
      const obj = {
        slug,
      };
      Axios.post(SIMILAR_PRODUCT_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(similarProductsdata(res.data.products));
          } else {
            dispatch(similarProductsdata([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----similar product always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadLastViewedProductData(productIds) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(lastViewedProductdata([]));
    try {
      const obj = {
        productIds,
      };
      console.log(`product data : ${JSON.stringify(obj)}`);
      Axios.post(MULTIPLE_PRODUCTS_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(lastViewedProductdata(res.data.products));
          } else {
            dispatch(lastViewedProductdata([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----last viewed product always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

export function loadSearchData(name, count) {
  return async (dispatch, getState) => {
    try {
      const obj = {
        count,
        limit: PRODUCT_LIMIT,
        field: 'max',
        filters: {
          catalogueName: name,
        },
        sortBy: {
          type: 'createdOn',
          order: -1,
        },
      };
      Axios.post(PRODUCT_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            if (count !== 0) {
              let newArray = getState().PRODUCTDATA;
              dispatch(
                productData((newArray = newArray.concat(res.data.products)))
              );
            } else {
              dispatch(productData(res.data.products));
            }
          } else {
            dispatch(productData([]));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----load search product always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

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

export function PRODUCTDATA(state = [], action) {
  switch (action.type) {
    case PRODUCT:
      return action.productData;
    default:
      return state;
  }
}

export function PRODUCTBYVIEWSDATA(state = [], action) {
  switch (action.type) {
    case PRODUCTBYVIEWS:
      return action.productByViewsData;
    default:
      return state;
  }
}

export function PRODUCTBYSOLDDATA(state = [], action) {
  switch (action.type) {
    case PRODUCTBYSOLD:
      return action.productBySoldData;
    default:
      return state;
  }
}

export function PRODUCTBYOFFERSDATA(state = [], action) {
  switch (action.type) {
    case PRODUCTBYOFFERS:
      return action.productByOffersData;
    default:
      return state;
  }
}

export function PRODUCTDETAILSDATA(state = '', action) {
  switch (action.type) {
    case PRODUCTDETAILS:
      return action.productDetailsdata;
    default:
      return state;
  }
}

export function SIMILARPRODUCTSDATA(state = [], action) {
  switch (action.type) {
    case SIMILARPRODUCTS:
      return action.similarProductsdata;
    default:
      return state;
  }
}

export function LASTVIEWEDPRODUCTDATA(state = [], action) {
  switch (action.type) {
    case LASTVIEWED:
      return action.lastViewedProductdata;
    default:
      return state;
  }
}

export function TOTALPRODUCTDATA(state = 0, action) {
  switch (action.type) {
    case TOTALPRODUCT:
      return action.totalProductData;
    default:
      return state;
  }
}

export function VARIANTDATA(state = '', action) {
  switch (action.type) {
    case VARIANT:
      return action.variantData;
    default:
      return state;
  }
}

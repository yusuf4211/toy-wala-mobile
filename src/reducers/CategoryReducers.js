import { CATEGORY, CATEGORYNAME, SUBCATEGORY } from '../constants/Constants';

export function CATEGORYDATA(state = [], action) {
  switch (action.type) {
    case CATEGORY:
      return action.categoryData;
    default:
      return state;
  }
}

export function SUBCATEGORYDATA(state = [], action) {
  switch (action.type) {
    case SUBCATEGORY:
      return action.subCategoryData;
    default:
      return state;
  }
}

export function CATEGORYNAMEDATA(state = '', action) {
  switch (action.type) {
    case CATEGORYNAME:
      return action.catNameData;
    default:
      return state;
  }
}

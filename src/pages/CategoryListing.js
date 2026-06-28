/* eslint-disable no-nested-ternary */
/* eslint-disable no-shadow */
/* eslint-disable no-plusplus */
/* eslint-disable no-lonely-if */
/* eslint-disable radix */
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable global-require */
import { useRoute } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  Image,
  Dimensions,
  Animated,
  Platform,
  TouchableOpacity,
  ActivityIndicator,
  FlatList
} from 'react-native';
import ShadowView from 'react-native-simple-shadow-view/src/ShadowView';
import { useDispatch, useSelector } from 'react-redux';
import Slider from 'rn-range-slider';
import { loadAddCartData } from '../actions/CartActions';
import loaderData from '../actions/LoaderActions';
import { loadLogoutData } from '../actions/LogoutActions';
import {
  loadProductData,
  loadProductDetailsData
} from '../actions/ProductActions';
import { PRODUCT_LIMIT } from '../api/ApiConstants';
import CheckBox from '../components/CheckBox';
import EmptyView from '../components/EmptyView';
import Header from '../components/Header';
import Rail from '../components/RangeSlider/Rail';
import RailSelected from '../components/RangeSlider/RailSelected';
import Thumb from '../components/RangeSlider/Thumb';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr
  },
  bg: {
    backgroundColor: Colors.bg_clr,
    paddingTop: 20,
    paddingBottom: 5,
    paddingHorizontal: 12
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.bg_clr
  },
  subcategoryView: {
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: Colors.border_clr,
    paddingHorizontal: 23.7,
    paddingVertical: 7.2,
    marginHorizontal: 8,
    alignSelf: 'baseline'
  },
  subcategoryTxt: {
    fontSize: 12,
    fontFamily: Fonts.semiBold
  },
  logo: {
    width: 10.6,
    height: 13,
    marginRight: 8
  },
  verticalLine: {
    width: 2,
    height: '100%',
    backgroundColor: Colors.verticallinebg_clr
  },
  filterView: {
    flex: 1,
    borderColor: Colors.border_clr,
    borderRadius: 5,
    borderWidth: 1,
    marginHorizontal: 20
  },
  openfilterView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 8
  },
  filterTxt: {
    fontSize: 11,
    fontFamily: Fonts.medium,
    color: Colors.heading_clr
  },
  detailView1: {
    padding: 15,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.white_clr,
    borderColor: 'transparent',
    borderRadius: 8,
    borderWidth: 1
  },
  cover: {
    backgroundColor: 'rgba(0,0,0,.5)'
  },
  sheet: {
    position: 'absolute',
    top: Dimensions.get('window').height,
    left: 0,
    right: 0,
    height: '100%',
    justifyContent: 'flex-end'
  },
  popup: {
    backgroundColor: Colors.white_clr,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    maxHeight: '40%',
    flex: 1
  },
  horizontalView3: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 15
  },
  sortTxt: {
    fontSize: 16,
    fontFamily: Fonts.bold,
    letterSpacing: 0.56,
    color: Colors.header_clr,
    textAlign: 'center',
    marginLeft: 15
  },
  clearTxt: {
    fontSize: 12,
    fontFamily: Fonts.semiBold,
    letterSpacing: 0.56,
    color: Colors.app_clr,
    textAlign: 'center'
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.line_clr,
    marginTop: 15
  },
  verticalLine1: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.line_clr
  },
  sortingDetails: {
    flexDirection: 'row',
    flex: 1
  },
  filterType: {
    flex: 0.4,
    flexDirection: 'column',
    backgroundColor: Colors.bg_clr
  },
  filterTypeDetails: {
    flex: 0.6,
    backgroundColor: Colors.white_clr,
    paddingTop: 15,
    paddingHorizontal: 15
  },
  filterTypeView: {
    padding: 15,
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderColor: Colors.line_clr
  },
  filterTypeTxt: {
    fontFamily: Fonts.bold,
    fontSize: 14,
    lineHeight: 22
  },
  horizontalView4: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: Colors.line_clr
  },
  mainTxt: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.onboardingtxt_clr,
    fontFamily: Fonts.regular
  },
  subTxt: {
    fontSize: 12,
    lineHeight: 22,
    color: Colors.searchborder_clr,
    fontFamily: Fonts.regular
  },
  shadowView: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    shadowColor: Colors.black_clr,
    shadowOffset: {
      width: 0,
      height: 0
    },
    ...Platform.select({
      ios: {
        shadowOpacity: 0.5
      },
      android: {
        shadowOpacity: 1
      }
    }),
    shadowRadius: 10,
    marginBottom: 20
  },
  horizontalView: {
    padding: 15,
    width: '100%',
    alignSelf: 'baseline',
    flexDirection: 'row',
    backgroundColor: Colors.white_clr,
    borderColor: 'transparent',
    borderRadius: 8,
    borderWidth: 1
  },
  imgView: {
    flex: 0.3
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'stretch'
  },
  detailView: {
    flex: 0.7,
    marginLeft: 20
  },
  horizontalView1: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  nameTxt: {
    fontSize: 15,
    color: Colors.wishlisttxt_clr,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    flex: 0.8
  },
  deleteImg: {
    tintColor: Colors.favimg_clr,
    width: 18,
    height: 18
  },
  weightTxt: {
    fontSize: 13,
    color: Colors.wishlistsubxt_clr,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    marginTop: 5.8
  },
  horizontalView2: {
    flexDirection: 'row',
    marginTop: 7.3,
    justifyContent: 'space-between'
  },
  offerpriceTxt: {
    fontSize: 16,
    color: Colors.header_clr,
    fontFamily: Fonts.semiBold,
    fontWeight: '600'
  },
  actualpriceView: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  actualpriceTxt: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    textAlign: 'center',
    color: Colors.delete_clr,
    fontSize: 10,
    fontFamily: Fonts.medium,
    marginLeft: 9.9,
    fontWeight: '500'
  },
  buttonView: {
    backgroundColor: Colors.app_clr,
    marginLeft: 31.9,
    flex: 1,
    padding: 8.4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonTxt: {
    fontSize: 10,
    color: Colors.white_clr,
    fontFamily: Fonts.bold,
    letterSpacing: 0.4
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: 30
  },
  circle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ACACAC',
    alignItems: 'center',
    justifyContent: 'center'
  },
  checkedCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.app_clr
  },
  radioButtonTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 14,
    letterSpacing: 0.5,
    marginLeft: 15,
    textAlign: 'left'
  },
  horizontalView5: {
    padding: 15,
    width: '100%',
    flexDirection: 'row',
    backgroundColor: Colors.white_clr,
    borderTopColor: Colors.line_clr,
    borderTopWidth: 1
  },
  bottomTabView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  root: {
    width: 12 * 2,
    height: 12 * 2,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#7f7f7f',
    backgroundColor: '#ffffff'
  },
  rangeTxt: {
    fontSize: 12,
    fontFamily: Fonts.semiBold,
    color: Colors.heading_clr,
    letterSpacing: 0.56
  },
  discountView: {
    width: 44,
    height: 20,
    backgroundColor:Colors.app_clr,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 0.2
  },
  discountTxt: {
    color: Colors.white_clr,
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: Fonts.semiBold
  },
  noStockTxt: {
    fontSize: 10,
    color: Colors.delete_clr,
    fontFamily: Fonts.bold,
    letterSpacing: 0.4
  }
});

const CategoryListing = (props) => {
  const route = useRoute();
  const { catSlug } = route.params;
  const [animation] = useState(new Animated.Value(0));
  const fullHeight = Dimensions.get('window').height;
  const [sortingData, setSortingData] = useState([]);
  const [bgColor1, setBgColor1] = useState(Colors.white_clr);
  const [bgColor2, setBgColor2] = useState(Colors.bg_clr);
  const [txtColor1, setTxtColor1] = useState(Colors.app_clr);
  const [txtColor2, setTxtColor2] = useState(Colors.onboardingtxt_clr);
  const [tabval, setTabVal] = useState(1);
  const [status, setStatus] = useState(0);
  const [font1, setFont1] = useState(Fonts.bold);
  const [font2, setFont2] = useState(Fonts.regular);
  const {
    SUBCATEGORYDATA,
    PRODUCTDATA,
    CODE401DATA,
    TOTALPRODUCTDATA,
    CATEGORYNAMEDATA
  } = useSelector((state) => state);
  const [selectedslug, setSelectedSlug] = useState('');
  const dispatch = useDispatch();
  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(100000);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(100000);
  const [type, setType] = useState('createdOn');
  const [object, setObject] = useState(-1);
  const [selectedId, setSelectedId] = useState(1);
  const renderThumb = useCallback(() => <Thumb />, []);
  const renderRail = useCallback(() => <Rail />, []);
  const renderRailSelected = useCallback(() => <RailSelected />, []);
  // const renderLabel = useCallback((value) => <Label text={value} />, []);
  // const renderNotch = useCallback(() => <Notch />, []);
  const handleValueChange = useCallback((low1, high1) => {
    setMin(low1);
    setMax(high1);
  }, []);
  const [count, setCount] = useState(0);
  const [
    onEndReachedCalledDuringMomentum,
    setonEndReachedCalledDuringMomentum
  ] = useState(true);
  const onMomentumScrollBegin = () => setonEndReachedCalledDuringMomentum(true);
  const [ageGroup, setAgeGroup] = useState([]);
  const [ageGroupData, setAgeGroupData] = useState([]);
  const array = [];
  let ageGroupArr = [];
  const [isLastPage, setIsLastPage] = useState(false);
  const [page, setPage] = useState(1);
  const [checked, setChecked] = useState([]);

  useEffect(() => {
    if (SUBCATEGORYDATA.length > 0) {
      if (SUBCATEGORYDATA[0].slug !== '') {
        setSelectedSlug(null);
        dispatch(loaderData(true));
        dispatch(
          loadProductData(catSlug, null, min, max, type, object, count, null)
        );
      }
      const data = [
        {
          id: 1,
          name: '12 Years above',
          minAge: 12,
          maxAge: 100
        },
        {
          id: 2,
          name: '8 - 11 Years',
          minAge: 8,
          maxAge: 11
        },
        {
          id: 3,
          name: '5 - 7 Years',
          minAge: 5,
          maxAge: 7
        },
        {
          id: 4,
          name: '3 - 4 Years',
          minAge: 3,
          maxAge: 4
        },
        {
          id: 5,
          name: 'Up to 2 Years',
          minAge: 0,
          maxAge: 2
        },
        {
          id: 6,
          name: 'Up to 1 Years',
          minAge: 0,
          maxAge: 1
        }
      ];

      setAgeGroupData(data);

      const initialCheck = data.map((x) => false);
      setChecked(initialCheck);

      setSortingData([
        {
          id: 1,
          name: 'Most Relevant',
          type: 'createdOn',
          object: -1
        },
        {
          id: 2,
          name: 'Popularity',
          type: 'views',
          object: -1
        },
        {
          id: 3,
          name: 'Price - Low to High',
          type: 'price',
          object: 1
        },
        {
          id: 4,
          name: 'Price - High to Low',
          type: 'price',
          object: -1
        },
        {
          id: 5,
          name: 'Newest First',
          type: 'datePosted',
          object: -1
        }
      ]);
    }
  }, [SUBCATEGORYDATA]);

  useEffect(() => {
    if (CODE401DATA !== 0) {
      dispatch(loadLogoutData(props.navigation, 'error'));
    }
  }, [CODE401DATA]);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const onSubCatClick = (item) => {
    setSelectedSlug(item.slug);
    dispatch(loaderData(true));
    if (ageGroup.length > 0) {
      dispatch(
        loadProductData(catSlug, item.slug, min, max, type, object, 0, ageGroup)
      );
    } else {
      dispatch(
        loadProductData(catSlug, item.slug, min, max, type, object, 0, null)
      );
    }
  };

  const backdrop = {
    transform: [
      {
        translateY: animation.interpolate({
          inputRange: [0, 0.01],
          outputRange: [fullHeight, 0],
          extrapolate: 'clamp'
        })
      }
    ],
    opacity: animation.interpolate({
      inputRange: [0.01, 0.5],
      outputRange: [0, 1],
      extrapolate: 'clamp'
    })
  };

  const slideUp = {
    transform: [
      {
        translateY: animation.interpolate({
          inputRange: [0.01, 1],
          outputRange: [0, -1 * fullHeight],
          extrapolate: 'clamp'
        })
      }
    ]
  };

  const handleOpen = (value) => {
    setStatus(value);
    Animated.timing(animation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true
    }).start();
  };

  const handleClose = () => {
    Animated.timing(animation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true
    }).start();
  };

  const onclick = (clickVal) => {
    if (clickVal === 1) {
      setBgColor1(Colors.white_clr);
      setBgColor2(Colors.bg_clr);
      setTxtColor1(Colors.app_clr);
      setTxtColor2(Colors.onboardingtxt_clr);
      setTabVal(clickVal);
      setFont1(Fonts.bold);
      setFont2(Fonts.regular);
    } else if (clickVal === 2) {
      setBgColor1(Colors.bg_clr);
      setBgColor2(Colors.white_clr);
      setTxtColor1(Colors.onboardingtxt_clr);
      setTxtColor2(Colors.app_clr);
      setTabVal(clickVal);
      setFont1(Fonts.regular);
      setFont2(Fonts.bold);
    }
  };

  const onAgeClick = (item, index) => {
    const checked1 = [...checked];
    checked1[index] = !checked[index];
    setChecked(checked1);

    if (checked1[index]) {
      array.push({ minAge: item.minAge, maxAge: item.maxAge });
      const arr = ageGroup.concat(array);
      if (arr.length > 0) {
        ageGroupArr = arr.filter(
          (arr, index, self) =>
            index ===
            self.findIndex(
              (t) => t.minAge === arr.minAge && t.maxAge === arr.maxAge
            )
        );
      } else {
        ageGroupArr = arr;
      }
      // console.log(`resultedArr : ${JSON.stringify(ageGroupArr)}`);
      setAgeGroup(ageGroupArr);
    } else {
      ageGroup.splice(
        ageGroup.findIndex((v) => v.minAge === item.minAge),
        1
      );
      // console.log(`resultedArr : ${JSON.stringify(ageGroup)}`);
      setAgeGroup(ageGroup);
    }
  };

  const filterdata = () => {
    switch (tabval) {
      case 1:
        return (
          <View style={{ flex: 1 }}>
            <FlatList
              data={ageGroupData}
              showsVerticalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <View key={item.id} style={styles.buttonContainer}>
                  <CheckBox
                    selected={checked[index]}
                    onPress={() => onAgeClick(item, index)}
                    text={item.name}
                    textStyle={[
                      styles.textStyle,
                      { fontSize: 12, marginLeft: 10 }
                    ]}
                    size={20}
                  />
                </View>
              )}
              keyExtractor={(item) => item.name}
            />
          </View>
        );
      case 2:
        return (
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Slider
              style={styles.slider}
              min={low}
              max={high}
              step={1}
              floatingLabel={false}
              renderThumb={renderThumb}
              renderRail={renderRail}
              renderRailSelected={renderRailSelected}
              // renderLabel={renderLabel}
              // renderNotch={renderNotch}
              onValueChanged={handleValueChange}
            />

            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Text style={styles.rangeTxt}>{min}</Text>
              <Text style={styles.rangeTxt}>{max}</Text>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  const clickSortingData = (id, typeVal, objectVal) => {
    setSelectedId(id);
    setType(typeVal);
    setObject(objectVal);
  };

  const clearFilters = () => {
    setMin(0);
    setMax(100000);
    setLow(0);
    setHigh(100000);
    setBgColor1(Colors.white_clr);
    setBgColor2(Colors.bg_clr);
    setTxtColor1(Colors.app_clr);
    setTxtColor2(Colors.onboardingtxt_clr);
    setTabVal(1);
    setFont1(Fonts.bold);
    setFont2(Fonts.regular);
    dispatch(loaderData(true));
    setIsLastPage(false);
    setCount(0);
    setPage(1);
    setChecked([false, false, false, false, false, false]);
    setAgeGroup([]);
    dispatch(
      loadProductData(
        catSlug,
        selectedslug,
        null,
        null,
        'createdOn',
        -1,
        0,
        null
      )
    );
    Animated.timing(animation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true
    }).start();
  };

  const applyFilter = () => {
    dispatch(loaderData(true));
    setIsLastPage(false);
    setCount(0);
    setPage(1);
    if (ageGroup.length > 0) {
      dispatch(
        loadProductData(
          catSlug,
          selectedslug,
          min,
          max,
          type,
          object,
          0,
          ageGroup
        )
      );
    } else {
      dispatch(
        loadProductData(catSlug, selectedslug, min, max, type, object, 0, null)
      );
    }
    Animated.timing(animation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true
    }).start();
  };

  const renderItem = ({ item }) => (
    <View key={item._id} style={{ flex: 1, paddingHorizontal: 20 }}>
      <TouchableOpacity
        onPress={() => {
          dispatch(loadProductDetailsData(item.slug));
          props.navigation.navigate('ProductDetailsScreen', {
            slug: item.slug
          });
        }}
      >
        <ShadowView style={styles.shadowView}>
          <View style={styles.horizontalView}>
            <View style={styles.imgView}>
              {item.selectedVariant && item.selectedVariant.imageUrls.length ? (
                <Image
                  style={styles.image}
                  source={{
                    uri: item.selectedVariant.imageUrls[0].url
                  }}
                  resizeMode="contain"
                />
              ) : item.productCatalogue.imageUrls.length ? (
                <Image
                  style={styles.image}
                  source={{
                    uri: item.productCatalogue.imageUrls[0].url
                  }}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  style={styles.image}
                  source={require('../assets/images/no_img.jpg')}
                  resizeMode="contain"
                />
              )}
            </View>
            <View style={styles.detailView}>
              <View style={styles.horizontalView1}>
                <Text
                  style={styles.nameTxt}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {item.catalogueName}
                </Text>

                {item.mrp != item.price && (
                  <View style={styles.discountView}>
                    <Text style={styles.discountTxt}>
                      -
                      {Math.abs(
                        parseInt(((item.mrp - item.price) / item.mrp) * 100)
                      )}
                      %
                    </Text>
                  </View>
                )}
              </View>

              {item.selectedVariant.variant.slice(0, 2).map((item1) => (
                <Text key={item1._id} style={styles.weightTxt}>
                  {item1.parentVariant.variantName} - {item1.value}
                </Text>
              ))}

              <View style={styles.horizontalView2}>
                <View style={{ flexDirection: 'row' }}>
                  <View style={styles.actualpriceView}>
                    <Text style={styles.offerpriceTxt}>
                      {Messages.rupee_sign}
                      {item.price}
                    </Text>
                  </View>
                  {item.mrp != item.price && (
                    <View style={styles.actualpriceView}>
                      <Text style={styles.actualpriceTxt}>
                        {Messages.rupee_sign}
                        {item.mrp}
                      </Text>
                    </View>
                  )}
                </View>

                {item.stock > 0 ? (
                  <TouchableOpacity
                    style={styles.buttonView}
                    onPress={() => {
                      dispatch(loaderData(true));
                      dispatch(loadAddCartData(item._id, 1));
                    }}
                  >
                    <View>
                      <Text style={styles.buttonTxt}>
                        {Messages.add_to_cart}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ) : (
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'flex-end'
                    }}
                  >
                    <Text style={styles.noStockTxt}>Out of Stock</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </ShadowView>
      </TouchableOpacity>
    </View>
  );

  const loadMoreData = () => {
    if (!onEndReachedCalledDuringMomentum) {
      setonEndReachedCalledDuringMomentum(true);
    } else {
      const totPages = Math.ceil(TOTALPRODUCTDATA / PRODUCT_LIMIT);

      let ageGroupArr = [];

      if (ageGroup.length > 0) {
        ageGroupArr = ageGroup;
      } else {
        ageGroupArr = [{ minAge: 0, maxAge: 100 }];
      }

      if (page < totPages) {
        const pageVal = page + 1;

        setPage(pageVal);

        const countVal = count + PRODUCT_LIMIT;
        const totCountVal = Number(
          TOTALPRODUCTDATA - (TOTALPRODUCTDATA % PRODUCT_LIMIT)
        );

        // console.log(`count val :${countVal}`);
        // console.log(`total count val :${totCountVal}`);

        setCount(countVal);
        dispatch(
          loadProductData(
            catSlug,
            selectedslug,
            min,
            max,
            type,
            object,
            countVal,
            ageGroupArr
          )
        );

        if (countVal === totCountVal) {
          setTimeout(() => {
            setIsLastPage(true);
          }, 2000);
        } else {
          setIsLastPage(false);
        }
      } else {
        setIsLastPage(true);
      }
    }
  };

  const renderFooter = () =>
    !isLastPage ? (
      <View>
        <ActivityIndicator size="large" color={Colors.app_clr} />
      </View>
    ) : null;

  return (
    <View style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      <Header
        type="backHeader"
        onPress={() => onBackPress()}
        headerTxt={CATEGORYNAMEDATA}
      />

      {SUBCATEGORYDATA.length > 0 ? (
        <>
          <View style={styles.bg}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {SUBCATEGORYDATA.map((item) => (
                <TouchableOpacity
                  key={item._id}
                  onPress={() => onSubCatClick(item)}
                >
                  {item.slug === selectedslug ? (
                    <View
                      style={[
                        styles.subcategoryView,
                        { backgroundColor: Colors.app_clr }
                      ]}
                    >
                      <Text
                        style={[
                          styles.subcategoryTxt,
                          { color: Colors.white_clr }
                        ]}
                      >
                        {item.name}
                      </Text>
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.subcategoryView,
                        { backgroundColor: Colors.categorybg_clr }
                      ]}
                    >
                      <Text
                        style={[
                          styles.subcategoryTxt,
                          { color: Colors.subheading_clr }
                        ]}
                      >
                        {item.name}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View
              style={{
                flexDirection: 'row',
                marginTop: 23.7
              }}
            >
              <View style={styles.filterView}>
                <TouchableOpacity
                  onPress={() => handleOpen('1')}
                  style={styles.openfilterView}
                >
                  <Image
                    style={styles.logo}
                    source={require('../assets/images/sorting.png')}
                    resizeMode="contain"
                  />
                  <Text style={styles.filterTxt}>Sort</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.verticalLine} />

              <View style={styles.filterView}>
                <TouchableOpacity
                  onPress={() => handleOpen('2')}
                  style={styles.openfilterView}
                >
                  <Image
                    style={styles.logo}
                    source={require('../assets/images/filter.png')}
                    resizeMode="contain"
                  />
                  <Text style={styles.filterTxt}>Filter</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {PRODUCTDATA.length > 0 ? (
            <FlatList
              data={PRODUCTDATA}
              renderItem={renderItem}
              // renderItem={({ item }) => <ProductRenderItem item={item} />}
              // renderItem={({ item }) => <RenderItem item={item} />}
              keyExtractor={(s) => Math.random().toString(12).substring(0)}
              showsVerticalScrollIndicator={false}
              bounces={false}
              onEndReached={
                PRODUCTDATA.length % PRODUCT_LIMIT === 0 ? loadMoreData : ''
              }
              onEndReachedThreshold={0.01} // if 90% scrolled, calls the function
              ListFooterComponent={
                PRODUCTDATA.length % PRODUCT_LIMIT === 0 ? renderFooter : ''
              }
              onMomentumScrollBegin={() => onMomentumScrollBegin()}
            />
          ) : (
            <EmptyView text="" />
          )}

          {status === '2' ? (
            <Animated.View
              style={[StyleSheet.absoluteFill, styles.cover, backdrop]}
            >
              <View style={[styles.sheet]}>
                <Animated.View style={[styles.popup, slideUp]}>
                  <View style={{ flex: 1, paddingTop: 15 }}>
                    <View style={styles.horizontalView3}>
                      <Text style={styles.sortTxt}>Filters</Text>

                      <TouchableOpacity onPress={() => clearFilters()}>
                        <Text style={styles.clearTxt}>CLEAR ALL</Text>
                      </TouchableOpacity>
                    </View>

                    <View style={styles.horizontalLine} />

                    <View style={styles.sortingDetails}>
                      <View style={styles.filterType}>
                        <TouchableOpacity onPress={() => onclick(1)}>
                          <View
                            style={[
                              styles.filterTypeView,
                              { backgroundColor: bgColor1 }
                            ]}
                          >
                            <Text
                              style={[
                                styles.filterTypeTxt,
                                { color: txtColor1, fontFamily: font1 }
                              ]}
                            >
                              Age Group
                            </Text>
                          </View>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => onclick(2)}>
                          <View
                            style={[
                              styles.filterTypeView,
                              { backgroundColor: bgColor2 }
                            ]}
                          >
                            <Text
                              style={[
                                styles.filterTypeTxt,
                                { color: txtColor2, fontFamily: font2 }
                              ]}
                            >
                              Price Range
                            </Text>
                          </View>
                        </TouchableOpacity>
                      </View>

                      <View style={styles.verticalLine1} />

                      <View style={styles.filterTypeDetails}>
                        {filterdata()}
                      </View>
                    </View>

                    <View style={styles.horizontalView5}>
                      <View style={styles.bottomTabView}>
                        <TouchableOpacity onPress={() => handleClose()}>
                          <Text
                            style={[
                              styles.clearTxt,
                              { color: Colors.header_clr }
                            ]}
                          >
                            CLOSE
                          </Text>
                        </TouchableOpacity>
                      </View>

                      <View style={styles.verticalLine1} />

                      <View style={styles.bottomTabView}>
                        <TouchableOpacity onPress={() => apply()}>
                          <Text style={styles.clearTxt}>APPLY</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </Animated.View>
              </View>
            </Animated.View>
          ) : (
            <Animated.View
              style={[StyleSheet.absoluteFill, styles.cover, backdrop]}
            >
              <View style={[styles.sheet]}>
                <Animated.View style={[styles.popup, slideUp]}>
                  <View style={{ flex: 1, paddingTop: 15 }}>
                    <View style={styles.horizontalView3}>
                      <Text style={styles.sortTxt}>Sort By</Text>

                      <Text style={styles.clearTxt}>CLEAR ALL</Text>
                    </View>

                    <View style={styles.horizontalLine} />

                    <View style={{ padding: 15 }}>
                      {sortingData.map((item) => (
                        <TouchableOpacity
                          key={item.id}
                          onPress={() =>
                            clickSortingData(item.id, item.type, item.object)
                          }
                        >
                          {item.id === selectedId ? (
                            <Text
                              style={[
                                styles.mainTxt,
                                { color: Colors.app_clr }
                              ]}
                            >
                              {item.name}
                            </Text>
                          ) : (
                            <Text style={styles.mainTxt}>{item.name}</Text>
                          )}
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  <View style={styles.horizontalView5}>
                    <View style={styles.bottomTabView}>
                      <TouchableOpacity onPress={() => handleClose()}>
                        <Text
                          style={[
                            styles.clearTxt,
                            { color: Colors.header_clr }
                          ]}
                        >
                          CLOSE
                        </Text>
                      </TouchableOpacity>
                    </View>

                    <View style={styles.verticalLine1} />

                    <View style={styles.bottomTabView}>
                      <TouchableOpacity onPress={() => applyFilter()}>
                        <Text style={styles.clearTxt}>APPLY</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </Animated.View>
              </View>
            </Animated.View>
          )}
        </>
      ) : (
        <EmptyView text="No Products Found" />
      )}
    </View>
  );
};

export default CategoryListing;

/* eslint-disable react/destructuring-assignment */
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable no-shadow */
/* eslint-disable react/no-array-index-key */
/* eslint-disable no-nested-ternary */
/* eslint-disable global-require */
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList
} from 'react-native';
import ShadowView from 'react-native-simple-shadow-view/src/ShadowView';
import { useDispatch, useSelector } from 'react-redux';
import {
  loadCategoryData,
  loadSubcategoryData
} from '../../actions/CategoryActions';
import { loadLogoutData } from '../../actions/LogoutActions';
import {
  loadLastViewedProductData,
  loadProductByOffersData,
  loadProductBySoldData,
  loadProductByViewsData
} from '../../actions/ProductActions';
import BannerList from '../../components/BannerList';
import EmptyView from '../../components/EmptyView';
import ProductListing from '../../components/ProductListing';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 1,
    paddingBottom: 40,
    backgroundColor: Colors.white_clr
  },
  background: {
    flex: 1
  },
  bg: {
    flex: 1
  },
  headerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: Colors.yellow_clr,
    paddingRight: 20.4,
    ...Platform.select({
      ios: {
        height: 80,
        shadowColor: Colors.black_clr,
        shadowOffset: {
          width: 0,
          height: 3
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65
      },
      android: {
        height: 80,
        elevation: 10
      }
    })
  },
  headerView: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
    ...Platform.select({
      ios: {
        // marginTop: 25,
        marginTop: 0
      },
      android: {
        marginTop: 0
      }
    })
  },
  headertxt: {
    color: Colors.header_clr,
    textAlign: 'center',
    fontSize: 18,
    paddingRight: 0,
    fontFamily: Fonts.bold,
    letterSpacing: 0.36,
    ...Platform.select({
      ios: {
        // marginTop: 25,
        marginTop: 0
      },
      android: {
        marginTop: 0
      }
    })
  },
  drawerImg: {
    width: 18,
    height: 16,
    tintColor: Colors.white_clr
  },
  locationView: {
    flex: 0.9,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  deliveryTxt: {
    fontSize: 11,
    fontFamily: Fonts.regular,
    color: Colors.white_clr,
    textAlign: 'left',
    marginLeft: 5.7
  },
  currentlocationView: {
    flexDirection: 'row',
    marginTop: 4.8,
    backgroundColor: Colors.white_clr,
    height: 32,
    alignItems: 'center',
    paddingLeft: 11,
    paddingRight: 15,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  currentlocationTxt: {
    fontSize: 11,
    fontFamily: Fonts.medium,
    color: Colors.header_clr,
    textAlign: 'left',
    marginLeft: 5.4,
    marginRight: 10.4
  },
  image: {
    width: 16,
    height: 16,
    tintColor: Colors.locationicon_clr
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
    maxHeight: '70%',
    flex: 1
  },
  sortView: {
    flexDirection: 'row',
    height: 50,
    width: '100%',
    paddingLeft: 15,
    paddingRight: 15
  },
  sortView1: {
    flex: 1,
    justifyContent: 'center'
  },
  emptyTxt: {
    fontSize: 17,
    fontFamily: Fonts.bold,
    color: Colors.heading_clr,
    textAlign: 'center'
  },
  inputTextStyle: {
    borderRadius: 6,
    borderWidth: 1,
    marginHorizontal: 15,
    height: 45,
    borderColor: Colors.checkbox_clr,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15
  },
  inputBox: {
    color: Colors.heading_clr,
    fontSize: 14,
    width: '85%',
    fontFamily: Fonts.medium
  },
  currentView: {
    flexDirection: 'row',
    paddingLeft: 15,
    marginTop: 15,
    alignItems: 'center',
    justifyContent: 'flex-start'
  },
  currentTxt: {
    color: Colors.app_clr,
    fontSize: 15,
    fontFamily: Fonts.medium,
    marginLeft: 10
  },
  horizontalLine: {
    height: 0.8,
    backgroundColor: Colors.checkbox_clr,
    marginHorizontal: 15,
    marginVertical: 10
  },
  savedaddTxt: {
    color: Colors.heading_clr,
    marginLeft: 15,
    fontSize: 14,
    fontFamily: Fonts.medium
  },
  addressView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    paddingHorizontal: 10,
    marginTop: 15,
    borderBottomColor: Colors.line_clr,
    borderBottomWidth: 0.2,
    paddingBottom: 15
  },
  image1: {
    width: 15,
    height: 15,
    alignSelf: 'center'
  },
  addressDetails: {
    marginLeft: 15
  },
  mainTxt: {
    color: Colors.heading_clr,
    fontSize: 13,
    fontFamily: Fonts.medium
  },
  subTxt: {
    color: Colors.subheading_clr,
    fontSize: 12.5,
    fontFamily: Fonts.medium
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 19.4,
    marginBottom: 11.9,
    paddingHorizontal: 10
  },
  mainTxt1: {
    color: Colors.wishlisttxt_clr,
    fontSize: 15,
    lineHeight: 22,
    fontFamily: Fonts.semiBold
  },
  mainTxt2: {
    color: Colors.wishlisttxt_clr,
    fontSize: 15,
    lineHeight: 22,
    fontFamily: Fonts.semiBold,
    marginTop: 35.4,
    paddingHorizontal: 10
  },
  subTxt1: {
    color: Colors.wishlisttxt_clr,
    fontSize: 15,
    lineHeight: 22,
    fontFamily: Fonts.regular
  },
  shadowView: {
    flex: 1,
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
    shadowRadius: 8
  },
  categoryView: {
    // flexDirection: 'column',
    borderColor: Colors.white_clr,
    backgroundColor: Colors.white_clr,
    borderRadius: 6,
    borderWidth: 1,
    paddingBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    height: undefined,
    marginLeft: 2,
    marginRight: 2,
    marginTop: 2,
    marginBottom: 2,
    borderColor: Colors.yellow_clr,
    borderWidth: 0.5
  },
  categoryImgView: {
    width: '100%',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    marginHorizontal: 2
  },
  categoryImg: {
    width: '100%',
    height: '100%'
  },
  categoryTxt: {
    fontSize: 11,
    color: Colors.wishlisttxt_clr,
    textAlign: 'center',
    fontFamily: Fonts.medium,
    marginTop: 10.7,
    lineHeight: 22,
    paddingHorizontal: 5
  },
  viewallTxt: {
    fontSize: 12,
    lineHeight: 22,
    color: Colors.onboardingtxt_clr,
    fontFamily: Fonts.medium
  }
});

const Home = (props) => {
  const dispatch = useDispatch();
  const {
    CATEGORYDATA,
    PRODUCTBYVIEWSDATA,
    PRODUCTBYSOLDDATA,
    PRODUCTBYOFFERSDATA,
    LASTVIEWEDPRODUCTDATA,
    CODE401DATA,
    BANNERDATA
  } = useSelector((state) => state);

  useEffect(() => {
    dispatch(loadCategoryData());
    dispatch(loadProductByViewsData('views'));
    dispatch(loadProductBySoldData('dealCount'));
    dispatch(loadProductByOffersData('discount'));
  }, []);

  async function loadData() {
    const idArray = await AsyncStorage.getItem('productIdArray');
    if (idArray !== null) {
      if (JSON.parse(idArray).length > 0) {
        dispatch(loadLastViewedProductData(JSON.parse(idArray)));
      }
    }
  }

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      loadData();
    });

    return unsubscribe;
  }, [props.navigation]);

  useEffect(() => {
    if (CODE401DATA !== 0) {
      dispatch(loadLogoutData(props.navigation, 'error'));
    }
  }, [CODE401DATA]);

  /**
   * TODO: this function is used to open the drawer
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const openDrawer = () => {
    props.navigation.toggleDrawer();
  };

  /**
   * TODO: this function is used to show the items of category lists
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param [item,index] {string/integer, string/integer}
   */
  const renderItem = ({ item, index }) => (
    <ShadowView key={index} style={styles.shadowView}>
      <TouchableOpacity
        style={styles.categoryView}
        onPress={() => {
          props.navigation.navigate('CategoryListingScreen', {
            catSlug: item.slug
          });
          dispatch(loadSubcategoryData(item.slug));
        }}
      >
        <View style={styles.categoryImgView}>
          {item.image !== '' ? (
            <Image
              source={{ uri: item.image }}
              style={styles.categoryImg}
              resizeMethod="scale"
              resizeMode="contain"
            />
          ) : (
            <Image
              source={require('../../assets/images/no_img.jpg')}
              style={styles.categoryImg}
              resizeMethod="scale"
              resizeMode="cover"
            />
          )}
        </View>
        <Text numberOfLines={2} style={styles.categoryTxt}>
          {item.name}
        </Text>
      </TouchableOpacity>
    </ShadowView>
  );

  /**
   * TODO: this function is used to show the items of category lists
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param [item,index] {string/integer, string/integer}
   */
  const renderItem1 = ({ item, index }) => (
    <ShadowView key={index} style={styles.shadowView}>
      <View style={styles.categoryView}>
        <View style={styles.categoryImgView}>
          <Image
            source={item.image}
            style={styles.categoryImg}
            // resizeMode="contain"
          />
        </View>
        <Text style={styles.categoryTxt}>{item.name}</Text>
      </View>
    </ShadowView>
  );

  const openCategory = () => {
    props.changeActiveTab(3);
  };

  return (
    <View style={styles.background}>
      <SafeAreaView>
        <View style={styles.headerStyle}>
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => openDrawer()}>
              <Image
                source={require('../../assets/images/drawerIcon.png')}
                style={styles.drawerImg}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.locationView}>
            <Image
              style={{ width: 180, height: 120 }}
              source={require('../../assets/images/logo.png')}
              resizeMode="contain"
            />
          </View>
        </View>
      </SafeAreaView>

      <View style={styles.bg}>
        {CATEGORYDATA.length > 0 ||
        PRODUCTBYVIEWSDATA.length > 0 ||
        PRODUCTBYSOLDDATA.length > 0 ||
        PRODUCTBYOFFERSDATA.length > 0 ||
        LASTVIEWEDPRODUCTDATA.length > 0 ||
        BANNERDATA.length > 0 ? (
          <View style={{ paddingHorizontal: 10 }}>
            <FlatList
              ListHeaderComponent={
                <>
                  {BANNERDATA.length > 0 && (
                    <View style={{ marginTop: 39.1 }}>
                      {/* <ExploreBanner
                    text="50% Discount On Organic Products"
                    image={require('../../assets/images/bannerimg.png')}
                  /> */}

                      <BannerList imageslist={BANNERDATA} props={props} />
                    </View>
                  )}

                  {PRODUCTBYOFFERSDATA.length > 0 && (
                    <>
                      <Text style={styles.mainTxt2}>
                        {Messages.blockbuster_offers}
                      </Text>

                      <View style={{ paddingHorizontal: 0 }}>
                        <ProductListing
                          productlist={PRODUCTBYOFFERSDATA.slice(0, 8)}
                          navigation={props.navigation}
                        />
                      </View>
                    </>
                  )}

                  {CATEGORYDATA.length > 0 && (
                    <View style={styles.horizontalView}>
                      <Text style={styles.mainTxt1}>
                        Shop<Text style={styles.subTxt1}> by category</Text>
                      </Text>

                      <TouchableOpacity onPress={() => openCategory()}>
                        <Text>View all</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </>
              }
              data={CATEGORYDATA.slice(0, 6)}
              renderItem={renderItem}
              numColumns={3}
              keyExtractor={(item) => item._id}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                <>
                  {PRODUCTBYSOLDDATA.length > 0 && (
                    <>
                      <Text style={styles.mainTxt2}>
                        {Messages.most_sold_products}
                      </Text>

                      <View style={{ paddingHorizontal: 0 }}>
                        <ProductListing
                          productlist={PRODUCTBYSOLDDATA.slice(0, 8)}
                          navigation={props.navigation}
                        />
                      </View>
                    </>
                  )}

                  {BANNERDATA.length > 0 && (
                    <View style={{ marginTop: 32.9 }}>
                      {/* <ExploreBanner
                    text="Get the Best Baby Rattles Toys"
                    image={require('../../assets/images/bannerimg.png')}
                  /> */}

                      <BannerList imageslist={BANNERDATA} />
                    </View>
                  )}

                  {PRODUCTBYVIEWSDATA.length > 0 && (
                    <>
                      <Text style={styles.mainTxt2}>
                        {Messages.most_viewed_products}
                      </Text>

                      <View style={{ paddingHorizontal: 0 }}>
                        <ProductListing
                          productlist={PRODUCTBYVIEWSDATA.slice(0, 8)}
                          navigation={props.navigation}
                        />
                      </View>
                    </>
                  )}

                  {LASTVIEWEDPRODUCTDATA.length > 0 && (
                    <>
                      <Text style={styles.mainTxt2}>
                        {Messages.last_viewed_products}
                      </Text>

                      <View style={{ paddingHorizontal: 0 }}>
                        <ProductListing
                          productlist={LASTVIEWEDPRODUCTDATA.slice(0, 8)}
                          navigation={props.navigation}
                        />
                      </View>
                    </>
                  )}
                </>
              }
              ListFooterComponentStyle={{ paddingBottom: 40 }}
            />
          </View>
        ) : (
          <EmptyView text="No Details found" />
        )}
      </View>
    </View>
  );
};

export default Home;

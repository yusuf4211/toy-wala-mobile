/* eslint-disable consistent-return */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-param-reassign */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-shadow */
/* eslint-disable global-require */
import { useRoute } from '@react-navigation/native';
import React, { useEffect, useState ,useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Share,
  Linking
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useDispatch, useSelector } from 'react-redux';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Moment from 'moment';
import Feather from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProductImageListing from '../components/ProductImageListing';
import ProductListing from '../components/ProductListing';
import RatingChart from '../components/RatingChart';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';
import loaderData from '../actions/LoaderActions';
import { loadAddCartData, loadCartData } from '../actions/CartActions';
import { loadAddWishlistData } from '../actions/WishlistActions';
import StarRating from '../components/StarRating';
import TabBar from '../components/TabBar';
import {
  loadProductDetailsData,
  loadSimilarProductData
} from '../actions/ProductActions';
import { HelperService } from '../HelperService/HelperService';

import ProductImageVideoViewListing from '../components/ProductImageVideoViewListing/ProductImageVideoViewListing';

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 1,
    paddingBottom: 40,
    backgroundColor: Colors.bg_clr
  },
  background: {
    flex: 1,
    padding: 0
  },
  bg: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20
  },
  imgBg: {
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.categorybg_clr,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 26.6,
 
    flexDirection:"column"
    
  },
  image: {
    width: 189.9,
    height: 189.9
  },
  favouriteView: {
    alignSelf: 'flex-end',
    marginRight: 25, 
    marginTop:22
 
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -20,
    marginBottom: 11.9,
    paddingHorizontal: 20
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
    paddingHorizontal: 20
  },
  subTxt1: {
    color: Colors.wishlisttxt_clr,
    fontSize: 15,
    lineHeight: 22,
    fontFamily: Fonts.regular
  },
  horizontalView1: {
    flexDirection: 'row',
    width: '100%',
    height: 58.5,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  bottomtabsView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  addtowishlistTxt: {
    color: Colors.addtowishlisttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.bold,
    letterSpacing: 0.56
  },
  addtocartTxt: {
    color: Colors.white_clr,
    fontSize: 14,
    fontFamily: Fonts.bold,
    letterSpacing: 0.56
  },
  typeTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 14,
    fontFamily: Fonts.regular,
    lineHeight: 18,
    paddingHorizontal: 20
  },
  mainTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 18,
    fontFamily: Fonts.bold,
    lineHeight: 22,
    paddingHorizontal: 20,
    marginTop: 3.9
  },
  mainTxtLink: {
    color: Colors.wishlisttxt_clr,
    fontSize: 15,
    lineHeight: 22,
    paddingHorizontal: 20,
    marginTop: 5,
    marginRight:14
  },
  showroomTxt: {
    color: Colors.searchborder_clr,
    fontSize: 14,
    fontFamily: Fonts.regular,
    lineHeight: 18
  },
  showroomPrice: {
    color: Colors.supporttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.regular,
    lineHeight: 18,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
  },
  ourTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 18,
    fontFamily: Fonts.bold,
    lineHeight: 18
  },
  ourPrice: {
    color: Colors.wishlisttxt_clr,
    fontSize: 18,
    fontFamily: Fonts.bold,
    lineHeight: 18
  },
  stockTxt: {
    fontSize: 16,
    lineHeight: 18,
    fontFamily: Fonts.medium
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.txtinputbg_clr,
    marginTop: 33.1,
    marginBottom: 17.7
  },
  horizontalLine1: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.txtinputbg_clr,
    marginTop: 17.7,
    marginBottom: 17.7
  },
  deliveryTxt: {
    color: Colors.searchborder_clr,
    fontSize: 16,
    fontFamily: Fonts.regular,
    lineHeight: 18
  },
  deliveryDate: {
    color: Colors.supporttxt_clr,
    fontSize: 18,
    fontFamily: Fonts.semiBold,
    lineHeight: 18
  },
  image1: {
    width: 22,
    height: 19,
    alignSelf: 'center'
  },
  deliveryAdd: {
    color: Colors.onboardingtxt_clr,
    fontSize: 16,
    fontFamily: Fonts.regular,
    lineHeight: 18,
    marginLeft: 10
  },
  pincodeView: {
    flex: 2,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: Colors.searchborder_clr,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15
  },
  pincodeTxt: {
    color: Colors.searchborder_clr,
    fontSize: 12,
    fontFamily: Fonts.regular,
    lineHeight: 22
  },
  reviewTxt: {
    marginTop: 28.4,
    color: Colors.heading_clr,
    fontSize: 13,
    fontFamily: Fonts.bold
  },
  ratingAvgTxt: {
    fontSize: 24,
    fontFamily: Fonts.semiBold,
    color: Colors.drawerfootertxt_clr
  },
  countTxt: {
    fontSize: 12,
    fontFamily: Fonts.regular,
    color: Colors.onboardingtxt_clr
  },
  likeImg: {
    width: 30,
    height: 30
  },
  horizontalView2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 32.2,
    alignItems: 'center'
  },
  ratingName: {
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    lineHeight: 26.6,
    color: Colors.name_clr
  },
  viewAllView: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderColor: Colors.app_clr,
    borderWidth: 1.5,
    marginHorizontal: 65,
    height: 52,
    marginTop: 40.5
  },
  viewAllTxt: {
    color: Colors.app_clr,
    fontSize: 15,
    fontFamily: Fonts.bold
  },
  dateTxt: {
    color: Colors.datetxt_clr,
    fontSize: 16,
    lineHeight: 26.6,
    fontFamily: Fonts.regular,
    textAlign: 'center'
  },
  imageView: { flexDirection: 'row', marginTop: 40, alignSelf: 'flex-end' },
  commentTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 13,
    lineHeight: 19,
    fontFamily: Fonts.regular,
    marginTop: 10
  },
  headerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: Colors.yellow_clr,
    height: 60
  },
  headerView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 15
  },
  headerTxt: {
    color: Colors.white_clr,
    fontFamily: Fonts.bold,
    fontSize: 18,
    letterSpacing: 0.36,
    flex: 0.8
  },
  qtyTxt: {
    fontSize: 15,
    color: Colors.heading_clr,
    fontFamily: Fonts.bold,
    letterSpacing: 0.4,
    marginHorizontal: 25
  },
  cartView: {
    width: 25,
    height: 25
  },
  cartQtyView: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.app_clr,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -4,
    right: -4
  },
  cartQtyTxt: {
    color: Colors.white_clr,
    fontSize: 12
  },
  dateTxt1: {
    fontSize: 14,
    fontFamily: Fonts.medium,
    color: Colors.heading_clr,
    marginLeft: 20,
    marginTop: 8,
    letterSpacing: 0.4
  },
  variantView: {
    marginTop: 10,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: Colors.border_clr,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 10
  },
  variantTxt: {
    fontSize: 12,
    fontFamily: Fonts.medium,
    color: Colors.heading_clr,
    letterSpacing: 0.4
  },
  heading: {
    fontSize: 14,
    color: Colors.onboardingtxt_clr,
    fontFamily: Fonts.semiBold,
    marginTop: 6,
    letterSpacing: 0.5,marginRight:15,
 
     
  }
});

const ProductDetails = (props) => {
  const route = useRoute();
  const { slug } = route.params;
  const [brand, setBrand] = useState('');
  const [qty, setQty] = useState(1);
  const array = [];
  const dispatch = useDispatch();
  const {
    PRODUCTDETAILSDATA,
    SIMILARPRODUCTSDATA,
    CARTDATA,
    VARIANTDATA
  } = useSelector((state) => state);
  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      dispatch(loadSimilarProductData(slug));
      //dispatch(loadCartData(''));
 
    });

    return unsubscribe;
  }, [props.navigation]);

  async function getProductId() {
    const idArray = await AsyncStorage.getItem('productIdArray');
    if (PRODUCTDETAILSDATA.data.product.productId !== null) {
      array.push(PRODUCTDETAILSDATA.data.product.productId);
      const productIdArray = Array.from(
        new Set(array.concat(JSON.parse(idArray)))
      );
      AsyncStorage.setItem('productIdArray', JSON.stringify(productIdArray));
    }
  }

  useEffect(() => {
    if (PRODUCTDETAILSDATA !== '') {
      if (
        PRODUCTDETAILSDATA.data.product.brand === null ||
        PRODUCTDETAILSDATA.data.product.brand === ''
      ) {
        setBrand('');
      } else {
        setBrand(PRODUCTDETAILSDATA.data.product.brand.name);
      }

      getProductId();
    }
  }, [PRODUCTDETAILSDATA]);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const onMinusClick = () => {
    if (qty > 1) {
      setQty(qty - 1);
    }
  };

  const onPlusClick = () => {
    if (qty + 1 > PRODUCTDETAILSDATA.data.product.stock) {
      Alert.alert(
        '',
        Messages.alert_texts.stock,
        [
          {
            text: 'OK',
            onPress: () => console.log('ok pressed')
          }
        ],
        { cancelable: false }
      );
      return 0;
    }
    if (qty < 2) {
      setQty(qty + 1);
    } else {
      Alert.alert(
        '',
        'You have already added maximum numbers in the cart for this product.'
      );
    }
  }
    
 
 

  console.log("navigation props", props.route.name) 

 
  
  useCallback((event)=>{
console.log("event-----------------",event)
  })
 
  return (
    <View style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />

      <SafeAreaView>
        <View style={styles.headerStyle}>
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => onBackPress()}>
              <Entypo size={30} color={Colors.white_clr} name="chevron-left" />
            </TouchableOpacity>

            <Text
              style={styles.headerTxt}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {PRODUCTDETAILSDATA !== '' &&
                PRODUCTDETAILSDATA.data.product.catalogueName}
            </Text>

            <TouchableOpacity
              onPress={() => props.navigation.navigate('MyCartScreen')}
            >
              <View style={styles.cartView}>
                <MaterialCommunityIcons
                  size={25}
                  color={Colors.white_clr}
                  name="cart-outline"
                />

                {CARTDATA !== '' &&
                  CARTDATA.status &&
                  CARTDATA.products.length > 0 && (
                    <View style={styles.cartQtyView}>
                      <Text style={styles.cartQtyTxt}>
                        {CARTDATA.products.length}
                      </Text>
                    </View>
                  )}
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      {PRODUCTDETAILSDATA !== '' && (
        <>
          <ScrollView
            contentContainerStyle={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.imgBg}>
              <View
                style={{ height: 330, }}
                // onPress={() =>
                //   props.navigation.navigate('ViewProductImagesScreen', {
                //     images:
                //       PRODUCTDETAILSDATA.data.product.selectedVariant &&
                //       PRODUCTDETAILSDATA.data.product.selectedVariant.imageUrls
                //         .length
                //         ? PRODUCTDETAILSDATA.data.product.selectedVariant
                //             .imageUrls
                //         : PRODUCTDETAILSDATA.data.product.productCatalogue
                //             .imageUrls.length
                //         ? PRODUCTDETAILSDATA.data.product.productCatalogue
                //             .imageUrls
                //         : null,
                //   })
                // }>
              >
                {PRODUCTDETAILSDATA.data.product.selectedVariant &&
                PRODUCTDETAILSDATA.data.product.selectedVariant.imageUrls
                  .length ? (
                  // <ProductImageListing
                  //   imageslist={
                  //     PRODUCTDETAILSDATA.data.product.selectedVariant.imageUrls
                  //   }
                  // />
                  <ProductImageVideoViewListing 
                  product={ PRODUCTDETAILSDATA.data.product.selectedVariant.imageUrls} 
                  youtube = {PRODUCTDETAILSDATA.data.product.selectedVariant.youtubeUrl}
                  thumbnail = {PRODUCTDETAILSDATA.data.product.productCatalogue.thumbnail }
               />
                ) : PRODUCTDETAILSDATA.data.product.productCatalogue.imageUrls
                    .length ? (
                  // <ProductImageListing
                  //   imageslist={
                  //     PRODUCTDETAILSDATA.data.product.productCatalogue.imageUrls
                  //   }
                  // />
                  <ProductImageVideoViewListing 
                  product={ PRODUCTDETAILSDATA.data.product.productCatalogue.imageUrls} 
                  youtube = {PRODUCTDETAILSDATA.data.product.productCatalogue.youtubeUrl}
                  thumbnail = {PRODUCTDETAILSDATA.data.product.productCatalogue.thumbnail }
               />
                ) : (
                  <Image
                    style={{ width: 250, height: '100%' }}
                    source={require('../assets/images/no_img.jpg')}
                    resizeMode="contain"
                  />
                )}
              </View>

             
            </View>
            

            <Text style={styles.mainTxt}>
              {PRODUCTDETAILSDATA.data.product.catalogueName}
            </Text>
            {
  PRODUCTDETAILSDATA.data.product.slug && (
    <TouchableOpacity onPress={()=>HelperService.shareUrlLink(PRODUCTDETAILSDATA.data.product.slug,props.route.name)}  >
    <Text style={styles.mainTxtLink}>{`${PRODUCTDETAILSDATA.data.product.slug}`}</Text>
    </TouchableOpacity>
  )
}   
            <TouchableOpacity
                style={styles.favouriteView}
                onPress={() =>
                  dispatch(
                    loadAddWishlistData(
                      [PRODUCTDETAILSDATA.data.product.productId],
                      'pDetail',
                      PRODUCTDETAILSDATA.data.product.slug
                    )
                  )
                }
              >
                {PRODUCTDETAILSDATA.data.product.isFavorite ? (
                  <FontAwesome size={22} color={Colors.app_clr} name="heart" />
                ) : (
                  <FontAwesome
                    size={22}
                    color={Colors.heading_clr}
                    name="heart-o"
                  />
                )}
              </TouchableOpacity>

          

            <View style={styles.horizontalView}>
              <Text style={styles.itcTxt}>
                By {PRODUCTDETAILSDATA.data.product.brand.name}
              </Text>
              
            </View>

            <View
              style={{ flexDirection: 'row', marginTop: 5, marginLeft: 12 }}
            >
              <View style={{ justifyContent: 'center', marginRight: 10 }}>
                <StarRating
                  rating={Number(
                    PRODUCTDETAILSDATA.data.product.ratingsAverage
                  ).toFixed(1)}
                  size={10}
                />
              </View>
              <Text style={styles.ratingsTxt}>
                {PRODUCTDETAILSDATA.data.product.reviewCount}
                {Messages.ratingnreview}
              </Text>
            </View>

            {PRODUCTDETAILSDATA.data.product.mrp !=
              PRODUCTDETAILSDATA.data.product.price && (
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: 10.9,
                  paddingHorizontal: 20
                }}
              >
                <Text style={styles.showroomTxt}>Mrp: </Text>
                <Text style={styles.showroomPrice}>
                  {Messages.rupee_sign} {PRODUCTDETAILSDATA.data.product.mrp}
                </Text>
              </View>
            )}

            <View
              style={{
                flexDirection: 'row',
                marginTop: 10.9,
                paddingHorizontal: 20,
                justifyContent: 'space-between'
              }}
            >
              <View style={{ flexDirection: 'row' }}>
                <Text style={styles.ourTxt}>Offer Price: </Text>
                <Text style={styles.ourPrice}>
                  {Messages.rupee_sign} {PRODUCTDETAILSDATA.data.product.price}
                </Text>
              </View>

              {PRODUCTDETAILSDATA.data.product.stock > 0 && (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginRight: 10
                  }}
                >
                  <Feather
                    name="minus-circle"
                    color={Colors.app_clr}
                    size={30}
                    onPress={() => onMinusClick()}
                  />
                  <Text style={styles.qtyTxt}>{qty}</Text>
                  <Feather
                    name="plus-circle"
                    color={Colors.app_clr}
                    size={30}
                    onPress={() => onPlusClick()}
                  />
                </View>
              )}
            </View>

            <View
              style={{
                flexDirection: 'row',
                marginTop: 10.9,
                paddingHorizontal: 20
              }}
            >
              {PRODUCTDETAILSDATA.data.product.stock > 0 ? (
                PRODUCTDETAILSDATA.data.product.stock < 10 ? (
                  <Text style={[styles.stockTxt, { color: Colors.app_clr }]}>
                    {PRODUCTDETAILSDATA.data.product.stock} Units Left
                  </Text>
                ) : (
                  <Text
                    style={[styles.stockTxt, { color: Colors.bannertxt_clr1 }]}
                  >
                    In Stock
                  </Text>
                )
              ) : (
                <Text style={[styles.stockTxt, { color: Colors.delete_clr }]}>
                  Out of Stock
                </Text>
              )}
            </View>

            {VARIANTDATA !== '' && (
              <View style={{ marginLeft: 20, marginTop: 9 }}>
                <Text style={[styles.heading, { color: Colors.heading_clr }]}>
                  Variants
                </Text>

                {VARIANTDATA.color.length && (
                  <>
                    <Text style={styles.heading}>Color</Text>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      {VARIANTDATA.color.map((item) => (
                        <TouchableOpacity
                          key={item.slug}
                          onPress={() => {
                            dispatch(loadProductDetailsData(item.slug));
                          }}
                        >
                          <View
                            key={item.slug}
                            style={[
                              styles.variantView,
                              {
                                borderColor:
                                  item.slug ===
                                  PRODUCTDETAILSDATA.data.product.slug
                                    ? Colors.app_clr
                                    : Colors.border_clr
                              }
                            ]}
                          >
                            <Text style={styles.variantTxt}>{item.label}</Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </>
                )}

                {VARIANTDATA.Size.length && (
                  <>
                    <Text style={styles.heading}>Size</Text>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      {VARIANTDATA.Size.map((item) => (
                        <TouchableOpacity
                          key={item.slug}
                          onPress={() => {
                            dispatch(loadProductDetailsData(item.slug));
                          }}
                        >
                          <View
                            key={item.slug}
                            style={[
                              styles.variantView,
                              {
                                borderColor:
                                  item.slug ===
                                  PRODUCTDETAILSDATA.data.product.slug
                                    ? Colors.app_clr
                                    : Colors.border_clr
                              }
                            ]}
                          >
                            <Text style={styles.variantTxt}>{item.label}</Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </>
                )}

                {VARIANTDATA.Weight.length && (
                  <>
                    <Text style={styles.heading}>Weight</Text>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      {VARIANTDATA.Weight.map((item) => (
                        <TouchableOpacity
                          key={item.slug}
                          onPress={() => {
                            dispatch(loadProductDetailsData(item.slug));
                          }}
                        >
                          <View
                            key={item.slug}
                            style={[
                              styles.variantView,
                              {
                                borderColor:
                                  item.slug ===
                                  PRODUCTDETAILSDATA.data.product.slug
                                    ? Colors.app_clr
                                    : Colors.border_clr
                              }
                            ]}
                          >
                            <Text style={styles.variantTxt}>{item.label}</Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </>
                )}
              </View>
            )}

            <View style={{ marginLeft: 20, marginTop: 10 }}>
              <Text
                style={[
                  styles.heading,
                  { fontFamily: Fonts.bold, color: Colors.heading_clr }
                ]}
              >
                {Messages.brand_details}
              </Text>

              <Text style={[styles.heading, { color: Colors.heading_clr }]}>
                {PRODUCTDETAILSDATA.data.product.brand.name}
              </Text>

              <Text style={[styles.heading, { color: Colors.heading_clr }]}>
                {PRODUCTDETAILSDATA.data.product.brand.description}
              </Text>
            </View>

            <TabBar
              longdesc={
                PRODUCTDETAILSDATA.data.product.productCatalogue.longDescription
              }
              shortdesc={
                PRODUCTDETAILSDATA.data.product.productCatalogue
                  .shortDescription
              }
              brand={brand}
              type={PRODUCTDETAILSDATA.data.product.productCatalogue.foodType}
              date={Moment(PRODUCTDETAILSDATA.data.product.expiryDate).format(
                'MM/DD/YYYY'
              )}
              age={`${PRODUCTDETAILSDATA.data.product.ageGroup.minAge} ${'-'} ${
                PRODUCTDETAILSDATA.data.product.ageGroup.maxAge
              } Years`}
              sku={PRODUCTDETAILSDATA.data.product.sku}
              country={PRODUCTDETAILSDATA.data.product.countryOfOrigin}
              hsn={PRODUCTDETAILSDATA.data.product.hsnCode}
              color={
                PRODUCTDETAILSDATA.data.product.selectedVariant.variant[0].value
              }
              size={
                PRODUCTDETAILSDATA.data.product.selectedVariant.variant[1].value
              }
              weight={
                PRODUCTDETAILSDATA.data.product.selectedVariant.variant[2].value
              }
              email={PRODUCTDETAILSDATA.data.product.manufacturerEmail}
              number={PRODUCTDETAILSDATA.data.product.manufacturerPhone}
              address={PRODUCTDETAILSDATA.data.product.manufacturerAddress}
            />

            {PRODUCTDETAILSDATA.data.product.reviews.length > 0 && (
              <View style={{ paddingHorizontal: 20 }}>
                <Text style={styles.reviewTxt}>
                  {Messages.ratingsandreview}
                </Text>

                <View style={{ flexDirection: 'row', marginTop: 30 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.ratingAvgTxt}>
                      {Number(
                        PRODUCTDETAILSDATA.data.product.ratingsAverage
                      ).toFixed(1)}
                    </Text>
                    <View style={{ justifyContent: 'center', marginTop: 5 }}>
                      <StarRating
                        rating={Number(
                          PRODUCTDETAILSDATA.data.product.ratingsAverage
                        ).toFixed(1)}
                        size={10}
                      />
                    </View>
                    <Text style={styles.countTxt}>
                      {PRODUCTDETAILSDATA.data.product.reviewCount} total
                    </Text>
                  </View>
                  <View style={{ flex: 1.5 }}>
                    <RatingChart
                      ratingdata={PRODUCTDETAILSDATA.data.product.reviews}
                      ratingVal={PRODUCTDETAILSDATA.data.product.ratingSum}
                    />
                  </View>
                </View>

                <Text style={styles.commentTxt}>
                  {PRODUCTDETAILSDATA.data.product.reviews[0].review}
                </Text>

                <View style={styles.horizontalView2}>
                  <Text style={styles.ratingName}>
                    {PRODUCTDETAILSDATA.data.product.reviews[0].username}
                  </Text>

                  <Text style={styles.dateTxt}>
                    {Moment(
                      PRODUCTDETAILSDATA.data.product.reviews[0].reviewedOn
                    ).format('DD MMM YYYY')}
                  </Text>
                </View>

                {PRODUCTDETAILSDATA.data.product.reviews.length > 1 && (
                  <TouchableOpacity
                    onPress={() =>
                      props.navigation.navigate('RateReviewScreen', {
                        slug: PRODUCTDETAILSDATA.data.product.slug
                      })
                    }
                  >
                    <View style={styles.viewAllView}>
                      <Text style={styles.viewAllTxt}>{Messages.view_all}</Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {SIMILARPRODUCTSDATA.length > 0 && (
              <>
                <Text style={styles.mainTxt2}>{SIMILARPRODUCTSDATA.length > 0?  Messages.similar_products:null}</Text>

                <View style={{ paddingHorizontal: 10 }}>
                  <ProductListing
                    productlist={SIMILARPRODUCTSDATA.slice(0, 8)}
                    navigation={props.navigation}
                  />
                </View>
              </>
            )}
          </ScrollView>

          {PRODUCTDETAILSDATA.data.product.stock > 0 && (
            <View style={styles.horizontalView1}>
              <TouchableOpacity
                style={[
                  styles.bottomtabsView,
                  { backgroundColor: Colors.txtinputbg_clr }
                ]}
                onPress={() => {
                  props.navigation.navigate('BuyNowCheckoutScreen', {
                    productId: PRODUCTDETAILSDATA.data.product._id,
                    qty
                  });
                  AsyncStorage.setItem('paymentstatus', 'false');
                }}
              >
                <View>
                  <Text style={styles.addtowishlistTxt}>Buy Now</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.bottomtabsView,
                  { backgroundColor: Colors.app_clr }
                ]}
                onPress={() => {
                  dispatch(loaderData(true));
                  dispatch(
                    loadAddCartData(PRODUCTDETAILSDATA.data.product._id, 1)
                  );
                }}
              >
                <View>
                  <Text style={styles.addtocartTxt}>
                    {Messages.add_to_cart}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default ProductDetails;

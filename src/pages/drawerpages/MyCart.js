/* eslint-disable consistent-return */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/destructuring-assignment */
/* eslint-disable global-require */
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  loadCartData,
  loadDeleteCartData,
  loadEmptyCartData,
  loadSmartBuyData,
  loadUpdateCartData
} from '../../actions/CartActions';
import { loadLogoutData } from '../../actions/LogoutActions';
import { loadProductDetailsData } from '../../actions/ProductActions';
import CheckBox from '../../components/CheckBox';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';

const styles = StyleSheet.create({
  background: {
    flex: 1
  },
  scrollView: {
    flexGrow: 1,
    paddingBottom: 40,
    backgroundColor: Colors.bg_clr
  },
  heading: {
    fontWeight: '700',
    fontSize: 18,
    lineHeight: 22.59,
    color: Colors.drawerfootertxt_clr,
    paddingLeft: 20,
    marginTop: 20,
    fontFamily: Fonts.regular
  },
  itemsTxt: {
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 23.04,
    color: Colors.onboardingtxt_clr,
    paddingLeft: 20,
    marginTop: 24,
    fontFamily: Fonts.regular
  },
  billdetails: {
    backgroundColor: Colors.categorybg_clr,
    borderTopColor: Colors.yellow_clr,
    borderBottomColor: Colors.yellow_clr,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    paddingHorizontal: 28,
    paddingVertical: 16,
    marginTop: 13.48
  },
  billdetails1: {
    backgroundColor: Colors.categorybg_clr,
    borderTopColor: Colors.yellow_clr,
    borderBottomColor: Colors.yellow_clr,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    paddingHorizontal: 28,
    paddingTop: 16,
    marginTop: 13.48
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  horizontalLine: {
    width: '100%',
    height: 0.5,
    backgroundColor: Colors.favimg_clr,
    marginTop: 3,
    marginBottom: 4.19
  },
  mainTxt: {
    fontWeight: '300',
    fontSize: 14,
    lineHeight: 17.57,
    color: Colors.drawerfootertxt_clr,
    fontFamily: Fonts.regular
  },
  mainTxt1: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 22.59,
    color: Colors.drawerfootertxt_clr,
    fontFamily: Fonts.regular
  },
  subTxt: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 22.59,
    color: Colors.freetxt_clr,
    fontFamily: Fonts.regular
  },
  applycode: {
    fontWeight: '600',
    fontSize: 16,
    lineHeight: 20.08,
    color: Colors.heading_clr,
    fontFamily: Fonts.regular,
    paddingLeft: 20,
    marginTop: 24.8
  },
  couponcodeView: {
    // width: '100%',
    height: 39.1,
    paddingLeft: 15,
    paddingRight: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: Colors.border_clr,
    borderRadius: 6,
    borderWidth: 1,
    marginTop: 15,
    marginHorizontal: 20
  },
  inputText: {
    width: '80%',
    backgroundColor: 'transparent',
    fontFamily: Fonts.medium
  },
  applycodeText: {
    color: Colors.app_clr,
    fontSize: 15,
    textAlign: 'center',
    fontFamily: Fonts.bold
  },
  btnView1: {
    marginHorizontal: 43.3,
    backgroundColor: Colors.app_clr,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 33.19,
    height: 52
  },
  btnTxt: {
    color: Colors.white_clr,
    fontSize: 15,
    lineHeight: 18.83,
    fontWeight: '700',
    fontFamily: Fonts.regular
  },
  cartdata: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'baseline',
    marginBottom: 20
  },
  imgView: {
    flex: 0.3
  },
  image: {
    width: '100%',
    height: '100%'
  },
  detailView: {
    flex: 0.7,
    marginLeft: 20
  },
  nameTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: '600',
    fontFamily: Fonts.regular
  },
  favourite: {
    width: 21.7,
    height: 19.2
  },
  weightTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 12,
    lineHeight: 15.06,
    fontWeight: '400',
    fontFamily: Fonts.regular,
    marginTop: 5
  },
  deleteImg: {
    tintColor: Colors.delete_clr,
    width: 14,
    height: 16
  },
  counterView: {
    borderColor: Colors.onboardingtxt_clr,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    height: 25
  },
  qtyTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 14,
    lineHeight: 16.32,
    fontWeight: '300',
    fontFamily: Fonts.regular,
    paddingHorizontal: 15
  },
  minusTxt: {
    color: Colors.app_clr,
    fontSize: 16,
    lineHeight: 16.32,
    fontWeight: '300',
    fontFamily: Fonts.regular,
    paddingHorizontal: 15,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
  },
  plusTxt: {
    color: Colors.app_clr,
    fontSize: 16,
    lineHeight: 16.32,
    fontWeight: '300',
    fontFamily: Fonts.regular,
    paddingHorizontal: 6
  },
  verticalLine: {
    height: '100%',
    width: 0.5,
    backgroundColor: Colors.onboardingtxt_clr
  },
  emptybg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.bg_clr
  },
  emptytext: {
    color: Colors.heading_clr,
    fontSize: 16,
    fontFamily: Fonts.bold
  },
  btnView: {
    backgroundColor: Colors.app_clr,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'transparent',
    borderWidth: 1,
    borderRadius: 6,
    marginTop: 20,
    height: 45,
    width: '60%',
    marginHorizontal: 20
  },
  btnText: {
    color: Colors.white_clr,
    fontSize: 14,
    fontFamily: Fonts.bold,
    letterSpacing: 0.46
  },
  smarbuyText: {
    color: Colors.smartBuytxt_clr,
    fontSize: 11,
    textAlign: 'left',
    marginLeft: 32,
    paddingVertical: 0,
    fontFamily: Fonts.regular
  }
});

const MyCart = (props) => {
  const [smartcheckboxval, setSmartCheckBoxVal] = useState(false);
  const dispatch = useDispatch();
  const { CARTDATA, CODE401DATA } = useSelector((state) => state);

  useEffect(() => {
    dispatch(loadCartData(''));
  }, []);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      dispatch(loadCartData(''));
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
    props.navigation.goBack();
  };

  /**
   * TODO: this function is used for checkbox functionality
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const handleCheckBox = () => {
    if (smartcheckboxval) {
      setSmartCheckBoxVal(false);
      dispatch(loadEmptyCartData());
    } else {
      setSmartCheckBoxVal(true);
      dispatch(loadSmartBuyData());
    }
  };

  const onMinusClick = (qtyValue, orderId, productId) => {
    if (qtyValue === 1) {
      // call remove api
      dispatch(loadDeleteCartData(orderId));
    } else {
      // call update api
      dispatch(loadUpdateCartData(productId, qtyValue - 1));
    }
  };

  const onPlusClick = (qtyValue, productId, stock) => {
    if (qtyValue + 1 > stock) {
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
    if (qtyValue < 2) {
      dispatch(loadUpdateCartData(productId, qtyValue + 1));
    } else {
      Alert.alert(
        '',
        'You have already added maximum numbers in the cart for this product.'
      );
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Header
        type="backHeader"
      onPress={() => openDrawer()}
      headerTxt={Messages.cart}
      />

      {CARTDATA !== '' ? (
        CARTDATA.status ? (
          CARTDATA.products.length > 0 ? (
            <ScrollView
              contentContainerStyle={styles.scrollView}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.background}>
                {/* <View style={{ paddingTop: 15, paddingLeft: 15 }}>
                  <CheckBox
                    selected={smartcheckboxval}
                    onPress={() => handleCheckBox()}
                    text={Messages.smart_buy}
                    textStyle={styles.textStyle}
                    size={20}
                  />
                  <Text style={styles.smarbuyText}>
                    {Messages.add_previous_order_to_cart}
                  </Text>
                </View>   */}

                <Text style={styles.heading}>{Messages.order_summary}</Text>

                <Text style={styles.itemsTxt}>{Messages.items}</Text>

                <View style={styles.billdetails1}>
                  {CARTDATA.products.map((item) => (
                    <View key={item._id} style={{ flex: 1 }}>
                      <TouchableOpacity
                        onPress={() => {
                          dispatch(loadProductDetailsData(item.slug));
                          props.navigation.navigate('ProductDetailsScreen', {
                            slug: item.slug
                          });
                        }}
                      >
                        <View style={styles.cartdata}>
                          <View style={styles.imgView}>
                            {item.selectedVariant &&
                            item.selectedVariant.imageUrls.length ? (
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
                                source={require('../../assets/images/no_img.jpg')}
                                resizeMode="contain"
                              />
                            )}
                          </View>

                          <View style={styles.detailView}>
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between'
                              }}
                            >
                              <Text
                                style={styles.nameTxt}
                                numberOfLines={2}
                                ellipsizeMode="tail"
                              >
                                {item.productCatalogue.name}
                              </Text>
                            </View>

                            {item.selectedVariant.variant
                              .slice(0, 2)
                              .map((item1) => (
                                <Text key={item1._id} style={styles.weightTxt}>
                                  {item1.parentVariant.variantName} -{' '}
                                  {item1.value}
                                </Text>
                              ))}

                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginTop: 11.68
                              }}
                            >
                              <View style={styles.counterView}>
                                <Text style={styles.qtyTxt}>
                                  {item.quantity}
                                </Text>

                                <View style={styles.verticalLine} />

                                <TouchableOpacity
                                  onPress={() =>
                                    onMinusClick(
                                      item.quantity,
                                      item._id,
                                      item.productId
                                    )
                                  }
                                >
                                  <Text style={styles.minusTxt}>{'  '}</Text>
                                </TouchableOpacity>

                                <View style={styles.verticalLine} />

                                <TouchableOpacity
                                  onPress={() =>
                                    onPlusClick(
                                      item.quantity,
                                      item.productId,
                                      item.stock
                                    )
                                  }
                                >
                                  <Text style={styles.plusTxt}> + </Text>
                                </TouchableOpacity>
                              </View>

                              <TouchableOpacity
                                onPress={() =>
                                  Alert.alert(
                                    '',
                                    Messages.alert_texts.cart,
                                    [
                                      {
                                        text: 'Cancel',
                                        onPress: () =>
                                          console.log('cancel pressed')
                                      },
                                      {
                                        text: 'OK',
                                        onPress: () => {
                                          dispatch(
                                            loadDeleteCartData(item._id)
                                          );
                                        }
                                      }
                                    ],
                                    { cancelable: false }
                                  )
                                }
                              >
                                <Image
                                  source={require('../../assets/images/delete.png')}
                                  style={styles.deleteImg}
                                />
                              </TouchableOpacity>

                              <Text>
                                {Messages.rupee_sign}
                                {item.price}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>

                <View style={styles.billdetails}>
                  <View style={styles.horizontalView}>
                    <Text style={styles.mainTxt}>{Messages.sub_total}</Text>
                    <Text style={styles.mainTxt}>
                      {Messages.rupee_sign}
                      {CARTDATA.cart_details.sub_total}
                    </Text>
                  </View>

                  <View style={styles.horizontalLine} />

                  <View style={styles.horizontalView}>
                    <Text style={styles.mainTxt}>
                      {Messages.delivery_charges}
                    </Text>
                    <Text style={styles.mainTxt}>₹0</Text>
                  </View>

                  <View style={styles.horizontalLine} />

                  <View style={styles.horizontalView}>
                    <Text style={styles.mainTxt1}>
                      {Messages.amount_payable}
                    </Text>
                    <Text style={styles.subTxt}>
                      {Messages.rupee_sign}
                      {CARTDATA.cart_details.total}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => {
                    props.navigation.navigate('CheckoutScreen');
                    AsyncStorage.setItem('paymentstatus', 'false');
                  }}
                >
                  <View style={styles.btnView1}>
                    <Text style={styles.btnTxt}>
                      {Messages.proceed_to_pay} {Messages.rupee_sign}
                      {CARTDATA.cart_details.total}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </ScrollView>
          ) : (
            <View style={{ flex: 1, backgroundColor: Colors.bg_clr }}>
              {/* <View style={{ paddingTop: 15, paddingLeft: 15 }}>
                <CheckBox
                  selected={smartcheckboxval}
                  onPress={() => handleCheckBox()}
                  text={Messages.smart_buy}
                  textStyle={styles.textStyle}
                  size={20}
                />
                <Text style={styles.smarbuyText}>
                  {Messages.add_previous_order_to_cart}
                </Text>
              </View> */}

              <View style={styles.emptybg}>
                <Text style={styles.emptytext}>No items in your cart</Text>

                <TouchableOpacity
                  style={styles.btnView}
                  onPress={() => {
                    props.changeActiveTab(1);
                  }}
                >
                  <View>
                    <Text style={styles.btnText}>Start Shopping</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          )
        ) : (
          <View style={styles.emptybg}>
            <Text style={styles.emptytext}>No items in your cart</Text>

            <TouchableOpacity
              style={styles.btnView}
              onPress={() => {
                props.navigation.goBack();
              }}
            >
              <View>
                <Text style={styles.btnText}>Start Shopping</Text>
              </View>
            </TouchableOpacity>
          </View>
        )
      ) : (
        <View style={styles.emptybg}>
          <Text style={styles.emptytext}>No items in your cart</Text>

          <TouchableOpacity
            style={styles.btnView}
            onPress={() => {
              props.navigation.goBack();
            }}
          >
            <View>
              <Text style={styles.btnText}>Start Shopping</Text>
            </View>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default MyCart;

/* eslint-disable no-underscore-dangle */
/* eslint-disable no-plusplus */
/* eslint-disable no-lonely-if */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable no-shadow */
/* eslint-disable global-require */
/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  StatusBar,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadAddressData } from '../actions/AddressActions';
import { loadLogoutData } from '../actions/LogoutActions';
import { loadCreateOrderData } from '../actions/OrderActions';
import { loadVoucherData, voucherData } from '../actions/VoucherActions';
import ErrorText from '../components/ErrorText';
import Header from '../components/Header';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';
import { loadCartData } from '../actions/CartActions';
import CheckBox from '../components/CheckBox';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bottomtabtext_clr
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.bottomtabtext_clr
  },
  bg: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.bottomtabtext_clr
  },
  numberView: {
    borderColor: Colors.border_clr,
    borderWidth: 1,
    borderRadius: 3,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.walletbg_clr,
    paddingTop: 14.5
  },
  numberTxt: {
    fontSize: 16,
    fontFamily: Fonts.semiBold,
    lineHeight: 26,
    letterSpacing: 0.32,
    color: Colors.wishlisttxt_clr
  },
  verifyImg: {
    width: 20.1,
    height: 20.1,
    marginLeft: 20
  },
  editImg: {
    width: 18.1,
    height: 18.1,
    tintColor: Colors.app_clr
  },
  contactTxt: {
    fontSize: 14,
    fontFamily: Fonts.bold,
    lineHeight: 26,
    letterSpacing: 0.28,
    color: Colors.heading_clr
  },
  contactNumberTxt: {
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: Colors.heading_clr,
    marginTop: 4
  },
  addressView: {
    borderColor: Colors.border_clr,
    borderWidth: 1,
    borderRadius: 3,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.white_clr
  },
  deliverView: {
    backgroundColor: Colors.orderbg_Clr,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 19.1,
    paddingVertical: 5.1
  },
  deliverTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 16,
    lineHeight: 26,
    letterSpacing: 0.32,
    fontFamily: Fonts.regular
  },
  btnView: {
    backgroundColor: Colors.app_clr,
    justifyContent: 'center',
    alignItems: 'center',
    height: 42.4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'transparent',
    marginBottom: 20
  },
  btnTxt: {
    color: Colors.white_clr,
    fontSize: 15,
    fontFamily: Fonts.bold,
    letterSpacing: 0.6
  },
  paymentView: {
    borderColor: Colors.border_clr,
    borderWidth: 1,
    borderRadius: 3,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.walletbg_clr,
    marginTop: 24.7,
    paddingLeft: 20.1,
    paddingVertical: 14.5
  },
  paymentDetails: {
    borderColor: Colors.border_clr,
    borderWidth: 1,
    borderRadius: 3,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.white_clr,
    marginTop: 22,
    padding: 22.1
  },
  paymentModeView: {
    marginTop: 34.3,
    marginBottom: 29
  },
  radioBtnView: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  selectView: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderColor: 'transparent',
    borderWidth: 1
  },
  paymentModeTxt: {
    marginLeft: 14.7,
    fontSize: 15,
    fontFamily: Fonts.semiBold
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  detailstxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 12,
    fontFamily: Fonts.bold
  },
  horizontalLine: {
    width: '100%',
    height: 0.5,
    backgroundColor: Colors.line_clr,
    marginVertical: 15.1
  },
  billingTxt: {
    color: Colors.heading_clr,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'left',
    fontFamily: Fonts.semiBold
  },
  couponcodeView: {
    // width: '100%',
    height: 40,
    paddingLeft: 15,
    paddingRight: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: Colors.border_clr,
    borderRadius: 6,
    borderWidth: 1,
    marginTop: 5,
    marginLeft: 15,
    marginRight: 15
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
  horizontalView3: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18.6,
    borderRadius: 6,
    backgroundColor: Colors.white_clr,
    height: 36.7,
    marginBottom: 18.2,
    borderWidth: 1,
    borderColor: Colors.border_clr
  },
  addAddressTxt: {
    fontSize: 16,
    color: Colors.app_clr,
    fontWeight: '600',
    marginLeft: 8,
    fontFamily: Fonts.semiBold,
    lineHeight: 26,
    letterSpacing: 0.32
  },
  addressView1: {
    borderRadius: 5,
    borderColor: Colors.border_clr,
    borderWidth: 1,
    width: '100%',
    alignSelf: 'baseline',
    flexDirection: 'column',
    marginBottom: 20
  },
  addressView2: {
    width: '100%',
    alignSelf: 'baseline',
    flexDirection: 'column'
  },
  horizontalView1: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 18.9
  },
  nameAddTxt: {
    fontFamily: Fonts.bold,
    fontSize: 14,
    lineHeight: 16.5,
    letterSpacing: 0.28,
    color: Colors.wishlisttxt_clr
  },
  btnView1: {
    height: 45,
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnTxt1: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 26,
    letterSpacing: 0.32
  },
  horizontalView2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  addressDetailsView: {
    width: '100%',
    borderColor: Colors.border_clr,
    borderRadius: 3,
    borderWidth: 1,
    alignSelf: 'baseline',
    marginTop: 11,
    marginBottom: 20
  },
  editImg1: {
    width: 13.7,
    height: 13.7,
    tintColor: Colors.app_clr
  },
  deleteImg: {
    width: 10.7,
    height: 13.7,
    tintColor: Colors.delete_clr,
    marginLeft: 17.2
  },
  addressTxt: {
    fontSize: 14,
    color: Colors.wishlisttxt_clr,
    fontFamily: Fonts.extraBold,
    letterSpacing: 0.28,
    lineHeight: 26
  },
  subaddressTxt: {
    fontSize: 14,
    color: Colors.onboardingtxt_clr,
    fontFamily: Fonts.regular,
    letterSpacing: 0.28,
    lineHeight: 20
  },
  horizontalLine1: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.line_clr,
    marginTop: 20,
    marginBottom: 15
  }
});

const Checkout = (props) => {
  const [borderClr1, setBorderClr1] = useState(Colors.app_clr);
  const [borderClr2, setBorderClr2] = useState(Colors.onboardingtxt_clr);
  const [bgClr1, setBgClr1] = useState(Colors.app_clr);
  const [bgClr2, setBgClr2] = useState(Colors.white_clr);
  const [txtClr1, setTxtClr1] = useState(Colors.wishlisttxt_clr);
  const [txtClr2, setTxtClr2] = useState(Colors.onboardingtxt_clr);
  const [coupon, setCoupon] = useState('');
  const [couponError, setCouponError] = useState('');
  const [subTotal, setSubTotal] = useState('');
  const [total, setTotal] = useState('');
  const [couponCash, setCouponCash] = useState(0);
  const [addressId, setSelectedAddressId] = useState('');
  const [addressId1, setSelectedAddressId1] = useState('');
  const [addressError, setAddressError] = useState('');
  const [deliverShow, setDeliverShow] = useState(false);
  const [billingShow, setBillingShow] = useState(false);
  const [addresscheckboxval, setAddresscheckboxval] = useState(true);
  const [deliverAddress, setDeliverAddress] = useState([]);
  const [billingAddress, setBillingAddress] = useState([]);
  const [paymentMode, setPaymentMode] = useState('online');
  const onlineDetailsArray = [];
  const productIdArray = [];
  const categoryIdArray = [];
  const [productIdArr, setProductIdArr] = useState([]);
  const [categoryIdArr, setCategoryArr] = useState([]);
  const dispatch = useDispatch();
  const { CARTDATA, VOUCHERDATA, CODE401DATA, ADDRESSDATA } = useSelector(
    (props) => props
  );

  async function getinitialData() {
    const paymentstatus = await AsyncStorage.getItem('paymentstatus');

    if (paymentstatus === 'true') {
      AsyncStorage.setItem('paymentstatus', 'false');

      const data = await AsyncStorage.getItem('payment_details');
      const response = JSON.parse(data);

      if (response.length > 0) {
        // console.log(`arrarrrrrrrrrrrrrrr : ${response}`);
        dispatch(
          loadCreateOrderData(props, response[0].address, coupon, 'online')
        );
      }
    } else {
      dispatch(loadCartData(coupon));
      setCouponError('');
      dispatch(voucherData(''));
      dispatch(loadAddressData());
      setAddressError('');
      setCoupon('');
    }
  }

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      getinitialData();
    });
    return unsubscribe;
  }, [props.navigation]);

  useEffect(() => {
    if (CARTDATA !== '') {
      if (CARTDATA.status) {
        setSubTotal(CARTDATA.cart_details.sub_total);
        setTotal(CARTDATA.cart_details.total.toFixed(2));
        setCouponCash(CARTDATA.cart_details.voucherCash.toFixed(2));

        for (let index = 0; index < CARTDATA.products.length; index++) {
          categoryIdArray.push(
            CARTDATA.products[index].productCatalogue.category.cat._id
          );
          productIdArray.push(CARTDATA.products[index].productCatalogue._id);
        }
        setCategoryArr(categoryIdArray);
        setProductIdArr(productIdArray);
      }
    }
  }, [CARTDATA]);

  useEffect(() => {
    if (VOUCHERDATA !== '') {
      if (VOUCHERDATA.message !== '') {
        if (VOUCHERDATA.message === 'expired') {
          setCouponError('Coupon you entered is expired');
        } else if (VOUCHERDATA.message === 'not-found') {
          setCouponError(`Coupon you entered doesn't exists`);
        } else if (VOUCHERDATA.message === 'Voucher Not valid for categories') {
          setCouponError(`Coupon you entered is not valid for categories`);
        } else if (
          VOUCHERDATA.message === 'Voucher Not valid for product' ||
          VOUCHERDATA.message === 'Voucher Not valid for products'
        ) {
          setCouponError(`Coupon you entered is not valid for products`);
        } else {
          setCouponError(VOUCHERDATA.message);
        }
      }
    }
  }, [VOUCHERDATA]);

  useEffect(() => {
    if (CODE401DATA !== 0) {
      dispatch(loadLogoutData(props.navigation, 'error'));
    }
  }, [CODE401DATA]);

  useEffect(() => {
    if (ADDRESSDATA.length > 0) {
      setDeliverAddress([
        {
          addressId: ADDRESSDATA[0].addressId,
          mobile: ADDRESSDATA[0].mobile,
          firstName: ADDRESSDATA[0].firstName,
          lastName: ADDRESSDATA[0].lastName,
          area: ADDRESSDATA[0].area,
          landmark: ADDRESSDATA[0].landmark,
          city: ADDRESSDATA[0].city,
          state: ADDRESSDATA[0].state,
          pincode: ADDRESSDATA[0].pincode,
          country: 'India',
          type: ADDRESSDATA[0].type,
          countryCode: '+91',
          orderAddressType: 'shipping'
        }
      ]);
      setSelectedAddressId(ADDRESSDATA[0].addressId);

      setBillingAddress([
        {
          addressId: ADDRESSDATA[0].addressId,
          mobile: ADDRESSDATA[0].mobile,
          firstName: ADDRESSDATA[0].firstName,
          lastName: ADDRESSDATA[0].lastName,
          area: ADDRESSDATA[0].area,
          landmark: ADDRESSDATA[0].landmark,
          city: ADDRESSDATA[0].city,
          state: ADDRESSDATA[0].state,
          pincode: ADDRESSDATA[0].pincode,
          country: 'India',
          type: ADDRESSDATA[0].type,
          countryCode: '+91',
          orderAddressType: 'billing'
        }
      ]);
      setSelectedAddressId1(ADDRESSDATA[0].addressId);
    }
  }, [ADDRESSDATA]);

  useEffect(() => {
    if (deliverAddress.length > 0) {
      if (addresscheckboxval) {
        setBillingAddress([
          {
            addressId: deliverAddress[0].addressId,
            mobile: deliverAddress[0].mobile,
            firstName: deliverAddress[0].firstName,
            lastName: deliverAddress[0].lastName,
            area: deliverAddress[0].area,
            landmark: deliverAddress[0].landmark,
            city: deliverAddress[0].city,
            state: deliverAddress[0].state,
            pincode: deliverAddress[0].pincode,
            country: 'India',
            type: deliverAddress[0].type,
            countryCode: '+91',
            orderAddressType: 'billing'
          }
        ]);
        setSelectedAddressId1(deliverAddress[0].addressId);
      }
    }
  }, [addresscheckboxval]);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const applyCoupon = () => {
    setCouponError('');
    dispatch(
      loadVoucherData(
        coupon,
        'cart',
        '',
        '',
        0,
        categoryIdArr,
        productIdArr,
        total
      )
    );
  };

  const onClickApply = () => {
    if (coupon === '') {
      setCouponError('Please enter coupon code');
    } else {
      applyCoupon();
    }
  };

  const onRadioButtonClick = (paymentMode) => {
    setPaymentMode(paymentMode);
    if (paymentMode === 'online') {
      setBorderClr1(Colors.app_clr);
      setBorderClr2(Colors.onboardingtxt_clr);
      setBgClr1(Colors.app_clr);
      setBgClr2(Colors.white_clr);
      setTxtClr1(Colors.wishlisttxt_clr);
      setTxtClr2(Colors.onboardingtxt_clr);
    } else if (paymentMode === 'cash') {
      setBorderClr1(Colors.onboardingtxt_clr);
      setBorderClr2(Colors.app_clr);
      setBgClr1(Colors.white_clr);
      setBgClr2(Colors.app_clr);
      setTxtClr1(Colors.onboardingtxt_clr);
      setTxtClr2(Colors.wishlisttxt_clr);
    }
  };

  const onSelectAddress = (item) => {
    setSelectedAddressId(item.addressId);
    setAddressError('');
    setDeliverAddress([
      {
        addressId: item.addressId,
        mobile: item.mobile,
        firstName: item.firstName,
        lastName: item.lastName,
        area: item.area,
        landmark: item.landmark,
        city: item.city,
        state: item.state,
        pincode: item.pincode,
        country: 'India',
        type: item.type,
        countryCode: '+91',
        orderAddressType: 'shipping'
      }
    ]);
  };

  const onSelectAddress1 = (item) => {
    setSelectedAddressId1(item.addressId);
    setAddressError('');
    setBillingAddress([
      {
        addressId: item.addressId,
        mobile: item.mobile,
        firstName: item.firstName,
        lastName: item.lastName,
        area: item.area,
        landmark: item.landmark,
        city: item.city,
        state: item.state,
        pincode: item.pincode,
        country: 'India',
        type: item.type,
        countryCode: '+91',
        orderAddressType: 'billing'
      }
    ]);
  };

  const handleValue = () => {
    setAddressError('');
    if (addresscheckboxval) {
      setAddresscheckboxval(false);
    } else {
      setAddresscheckboxval(true);
    }
  };

  const onClickPay = () => {
    if (ADDRESSDATA.length > 0) {
      const addressArray = deliverAddress.concat(billingAddress);
      // console.log(`addressArray : ${JSON.stringify(addressArray)}`);

      if (paymentMode === 'online') {
        onlineDetailsArray.push({
          address: addressArray
        });
        // console.log(`payment data : ${JSON.stringify(onlineDetailsArray)}`);
        AsyncStorage.setItem(
          'payment_details',
          JSON.stringify(onlineDetailsArray)
        );
        props.navigation.navigate('OnlinePaymentScreen');
      } else {
        dispatch(loadCreateOrderData(props, addressArray, coupon, 'cod'));
      }
    } else {
      setAddressError('You have not added your Delivery Address');
    }
  };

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
        headerTxt="CHECKOUT"
      />

      <ScrollView
        horizontal={false}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        <View style={styles.bg}>
          <View style={styles.addressView}>
            <View style={styles.deliverView}>
              <Text style={styles.deliverTxt}>{Messages.delivery_address}</Text>

              {!deliverShow ? (
                <MaterialIcons
                  name="keyboard-arrow-down"
                  size={30}
                  color={Colors.app_clr}
                  onPress={() => setDeliverShow(true)}
                />
              ) : (
                <MaterialIcons
                  name="keyboard-arrow-up"
                  size={30}
                  color={Colors.app_clr}
                  onPress={() => setDeliverShow(false)}
                />
              )}
            </View>

            {deliverAddress.slice(0, 1).map((item) => (
              <View key={item.addressId} style={styles.addressView2}>
                <View style={styles.horizontalView1}>
                  <MaterialIcons
                    name="home"
                    size={20}
                    color={Colors.app_clr}
                    style={{ flex: 0.1 }}
                  />

                  <View style={{ flexDirection: 'column', flex: 0.9 }}>
                    <Text style={styles.nameAddTxt}>
                      {item.firstName} {item.lastName}
                    </Text>

                    <Text
                      style={[styles.nameAddTxt, { fontFamily: Fonts.medium }]}
                    >
                      {item.area}, {item.city}, {item.state},
                    </Text>

                    <Text
                      style={[styles.nameAddTxt, { fontFamily: Fonts.medium }]}
                    >
                      Pincode {item.pincode}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity onPress={() => onSelectAddress(item)}>
                  {item.addressId === addressId ? (
                    <View
                      style={[
                        styles.btnView1,
                        { backgroundColor: Colors.app_clr }
                      ]}
                    >
                      <Text
                        style={[styles.btnTxt1, { color: Colors.white_clr }]}
                      >
                        Selected Address
                      </Text>
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.btnView1,
                        { backgroundColor: Colors.favimg_clr }
                      ]}
                    >
                      <Text
                        style={[
                          styles.btnTxt1,
                          { color: Colors.wishlisttxt_clr }
                        ]}
                      >
                        Select Address
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            ))}

            {deliverShow && (
              <View style={{ paddingHorizontal: 13.6 }}>
                {ADDRESSDATA.length < 5 ? (
                  <TouchableOpacity
                    onPress={() =>
                      props.navigation.navigate('NewAddressScreen', {
                        comefrom: 'new'
                      })
                    }
                  >
                    <View style={styles.horizontalView3}>
                      <Entypo name="plus" size={18} color={Colors.app_clr} />
                      <Text style={styles.addAddressTxt}>
                        {Messages.add_new_address}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ) : (
                  <View style={{ marginBottom: 20 }} />
                )}

                {ADDRESSDATA.map((item) => (
                  <View key={item.addressId} style={styles.addressView1}>
                    <View style={styles.horizontalView1}>
                      <MaterialIcons
                        name="home"
                        size={20}
                        color={Colors.app_clr}
                        style={{ flex: 0.1 }}
                      />

                      <View style={{ flexDirection: 'column', flex: 0.9 }}>
                        <Text style={styles.nameAddTxt}>
                          {item.firstName} {item.lastName}
                        </Text>

                        <Text
                          style={[
                            styles.nameAddTxt,
                            { fontFamily: Fonts.medium }
                          ]}
                        >
                          {item.area}, {item.city}, {item.state},
                        </Text>

                        <Text
                          style={[
                            styles.nameAddTxt,
                            { fontFamily: Fonts.medium }
                          ]}
                        >
                          Pincode {item.pincode}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity onPress={() => onSelectAddress(item)}>
                      {item.addressId === addressId ? (
                        <View
                          style={[
                            styles.btnView1,
                            { backgroundColor: Colors.app_clr }
                          ]}
                        >
                          <Text
                            style={[
                              styles.btnTxt1,
                              { color: Colors.white_clr }
                            ]}
                          >
                            Selected Address
                          </Text>
                        </View>
                      ) : (
                        <View
                          style={[
                            styles.btnView1,
                            { backgroundColor: Colors.favimg_clr }
                          ]}
                        >
                          <Text
                            style={[
                              styles.btnTxt1,
                              { color: Colors.wishlisttxt_clr }
                            ]}
                          >
                            Select Address
                          </Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          <View style={{ marginTop: 20 }}>
            <CheckBox
              selected={addresscheckboxval}
              onPress={() => handleValue()}
              text="Use Billing Address same as Delivery Address"
              textStyle={styles.textStyle}
              size={20}
            />
          </View>

          {!addresscheckboxval && (
            <View style={[styles.addressView, { marginTop: 20 }]}>
              <View style={styles.deliverView}>
                <Text style={styles.deliverTxt}>
                  {Messages.billing_address}
                </Text>

                {!billingShow ? (
                  <MaterialIcons
                    name="keyboard-arrow-down"
                    size={30}
                    color={Colors.app_clr}
                    onPress={() => setBillingShow(true)}
                  />
                ) : (
                  <MaterialIcons
                    name="keyboard-arrow-up"
                    size={30}
                    color={Colors.app_clr}
                    onPress={() => setBillingShow(false)}
                  />
                )}
              </View>

              {billingAddress.slice(0, 1).map((item) => (
                <View key={item.addressId} style={styles.addressView2}>
                  <View style={styles.horizontalView1}>
                    <MaterialIcons
                      name="home"
                      size={20}
                      color={Colors.app_clr}
                      style={{ flex: 0.1 }}
                    />

                    <View style={{ flexDirection: 'column', flex: 0.9 }}>
                      <Text style={styles.nameAddTxt}>
                        {item.firstName} {item.lastName}
                      </Text>

                      <Text
                        style={[
                          styles.nameAddTxt,
                          { fontFamily: Fonts.medium }
                        ]}
                      >
                        {item.area}, {item.city}, {item.state},
                      </Text>

                      <Text
                        style={[
                          styles.nameAddTxt,
                          { fontFamily: Fonts.medium }
                        ]}
                      >
                        Pincode {item.pincode}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity onPress={() => onSelectAddress1(item)}>
                    {item.addressId === addressId1 ? (
                      <View
                        style={[
                          styles.btnView1,
                          { backgroundColor: Colors.app_clr }
                        ]}
                      >
                        <Text
                          style={[styles.btnTxt1, { color: Colors.white_clr }]}
                        >
                          Selected Address
                        </Text>
                      </View>
                    ) : (
                      <View
                        style={[
                          styles.btnView1,
                          { backgroundColor: Colors.favimg_clr }
                        ]}
                      >
                        <Text
                          style={[
                            styles.btnTxt1,
                            { color: Colors.wishlisttxt_clr }
                          ]}
                        >
                          Select Address
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                </View>
              ))}

              {billingShow && (
                <View style={{ paddingHorizontal: 13.6 }}>
                  <TouchableOpacity
                    onPress={() =>
                      props.navigation.navigate('NewAddressScreen', {
                        comefrom: 'new'
                      })
                    }
                  >
                    <View style={styles.horizontalView3}>
                      <Entypo name="plus" size={18} color={Colors.app_clr} />
                      <Text style={styles.addAddressTxt}>
                        {Messages.add_new_address}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  {ADDRESSDATA.map((item) => (
                    <View key={item.addressId} style={styles.addressView1}>
                      <View style={styles.horizontalView1}>
                        <MaterialIcons
                          name="home"
                          size={20}
                          color={Colors.app_clr}
                          style={{ flex: 0.1 }}
                        />

                        <View style={{ flexDirection: 'column', flex: 0.9 }}>
                          <Text style={styles.nameAddTxt}>
                            {item.firstName} {item.lastName}
                          </Text>

                          <Text
                            style={[
                              styles.nameAddTxt,
                              { fontFamily: Fonts.medium }
                            ]}
                          >
                            {item.area}, {item.city}, {item.state},
                          </Text>

                          <Text
                            style={[
                              styles.nameAddTxt,
                              { fontFamily: Fonts.medium }
                            ]}
                          >
                            Pincode {item.pincode}
                          </Text>
                        </View>
                      </View>

                      <TouchableOpacity onPress={() => onSelectAddress1(item)}>
                        {item.addressId === addressId1 ? (
                          <View
                            style={[
                              styles.btnView1,
                              { backgroundColor: Colors.app_clr }
                            ]}
                          >
                            <Text
                              style={[
                                styles.btnTxt1,
                                { color: Colors.white_clr }
                              ]}
                            >
                              Selected Address
                            </Text>
                          </View>
                        ) : (
                          <View
                            style={[
                              styles.btnView1,
                              { backgroundColor: Colors.favimg_clr }
                            ]}
                          >
                            <Text
                              style={[
                                styles.btnTxt1,
                                { color: Colors.wishlisttxt_clr }
                              ]}
                            >
                              Select Address
                            </Text>
                          </View>
                        )}
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}

          <View style={[styles.addressView, { marginTop: 20 }]}>
            <View style={styles.deliverView}>
              <Text style={styles.deliverTxt}>Payment</Text>
            </View>

            <Text
              style={[styles.billingTxt, { marginLeft: 15, marginTop: 15 }]}
            >
              {Messages.coupon}
            </Text>

            <View style={styles.couponcodeView}>
              <TextInput
                placeholder={Messages.type_coupon_code}
                placeholderTextColor={Colors.border_clr}
                style={styles.inputText}
                value={coupon}
                keyboardType="default"
                returnKeyType="done"
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={(coupon) => {
                  setCoupon(coupon);
                  setCouponError('');
                }}
              />

              <TouchableOpacity onPress={() => onClickApply()}>
                <Text style={styles.applycodeText}>{Messages.apply}</Text>
              </TouchableOpacity>
            </View>

            <View style={{ marginLeft: 20 }}>
              {couponError !== '' && <ErrorText text={couponError} />}
            </View>

            <View style={{ paddingHorizontal: 15.5 }}>
              <View style={styles.paymentDetails}>
                <View style={styles.horizontalView}>
                  <Text style={styles.detailstxt}>{Messages.sub_total}</Text>
                  <Text style={styles.detailstxt}>
                    {Messages.rupee_sign}
                    {subTotal}
                  </Text>
                </View>

                <View style={[styles.horizontalView, { marginTop: 15.1 }]}>
                  <Text style={styles.detailstxt}>Delivery Charges</Text>
                  <Text style={styles.detailstxt}>{Messages.rupee_sign}0</Text>
                </View>

                <View style={[styles.horizontalView, { marginTop: 15.1 }]}>
                  <Text style={styles.detailstxt}>Coupon</Text>
                  <Text style={styles.detailstxt}>
                    -{Messages.rupee_sign}
                    {couponCash}
                  </Text>
                </View>

                <View style={styles.horizontalLine} />

                <View style={styles.horizontalView}>
                  <Text style={styles.detailstxt}>Amount Payable</Text>
                  <Text style={styles.detailstxt}>
                    {Messages.rupee_sign}
                    {total}
                  </Text>
                </View>
              </View>

              <View style={styles.paymentModeView}>
                <TouchableOpacity
                  onPress={() => onRadioButtonClick('online')}
                  style={{ flexDirection: 'row' }}
                >
                  <View
                    style={[styles.radioBtnView, { borderColor: borderClr1 }]}
                  >
                    <View
                      style={[styles.selectView, { backgroundColor: bgClr1 }]}
                    />
                  </View>
                  <Text style={[styles.paymentModeTxt, { color: txtClr1 }]}>
                    {Messages.online_banking}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => onRadioButtonClick('cash')}
                  style={{ flexDirection: 'row', marginTop: 10 }}
                >
                  <View
                    style={[styles.radioBtnView, { borderColor: borderClr2 }]}
                  >
                    <View
                      style={[styles.selectView, { backgroundColor: bgClr2 }]}
                    />
                  </View>
                  <Text style={[styles.paymentModeTxt, { color: txtClr2 }]}>
                    {Messages.cash_on_delivery}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {addressError !== '' && <ErrorText text={addressError} />}

          <TouchableOpacity onPress={() => onClickPay()}>
            <View
              style={[
                styles.btnView,
                { marginHorizontal: 14.1, marginTop: 27.1 }
              ]}
            >
              <Text style={styles.btnTxt}>Make Payment</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Checkout;

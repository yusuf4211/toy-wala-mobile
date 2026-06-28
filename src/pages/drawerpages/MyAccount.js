/* eslint-disable no-plusplus */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable no-shadow */
/* eslint-disable no-console */
/* eslint-disable global-require */
import React, { useEffect, useState } from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import { useDispatch, useSelector } from 'react-redux';
import Moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadLogoutData } from '../../actions/LogoutActions';
import { loadCancelOrderData, loadOrderData } from '../../actions/OrderActions';
import { loadProfileData } from '../../actions/ProfileActions';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';
import { loadReorderCartData } from '../../actions/CartActions';
import { sendLoginOtpData } from '../../actions/VerifyOTPActions';
import loaderData from '../../actions/LoaderActions';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
  },
  bg: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.bg_clr,
  },
  horizontalView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heading: {
    fontSize: 18,
    color: Colors.heading_clr,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    paddingVertical: 0,
    letterSpacing: 0.3,
    lineHeight: 26,
  },
  imageView: {
    flex: 0.1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  image: {
    width: 18,
    height: 18,
    marginLeft: 8.6,
    tintColor: Colors.white_clr,
    alignSelf: 'center',
  },
  image1: {
    width: 20,
    height: 20,
  },
  tickImg: {
    width: 16,
    height: 18,
    tintColor: Colors.bannertxt_clr1,
    marginRight: 5,
  },
  crossImg: {
    width: 14,
    height: 14,
    tintColor: Colors.minus_clr,
    marginLeft: 5,
  },
  subHeading: {
    fontSize: 15,
    color: Colors.subheading_clr,
    fontWeight: '600',
    marginLeft: 0,
    fontFamily: Fonts.semiBold,
    paddingVertical: 0,
    letterSpacing: 0.3,
    lineHeight: 26,
  },
  resetPassTxt: {
    color: Colors.app_clr,
    marginTop: 35.1,
    fontSize: 15,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    alignSelf: 'flex-end',
  },
  bioView: {
    width: '100%',
    height: 90,
    padding: 10,
    borderColor: Colors.border_clr,
    borderWidth: 1,
    borderRadius: 7,
    marginTop: 11,
  },
  bioText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.subheading_clr,
    textAlign: 'left',
    fontFamily: Fonts.semiBold,
  },
  orderView: {
    width: '100%',
    // height: 132,
    alignSelf: 'baseline',
    borderColor: Colors.border_clr,
    borderWidth: 1,
    borderRadius: 7,
    marginTop: 20,
  },
  currentorderView: {
    width: '100%',
    height: 48,
    backgroundColor: Colors.orderbg_Clr,
    padding: 10,
    justifyContent: 'center',
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
  },
  currentorderText: {
    color: Colors.heading_clr,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'left',
    fontFamily: Fonts.medium,
  },
  orderDetailsView: {
    padding: 10,
  },
  orderDetailsText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.border_clr,
    marginTop: 8.3,
    marginBottom: 0.9,
  },
  headerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: Colors.yellow_clr,
    height: 60,
  },
  headerView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  headerTxt: {
    color: Colors.white_clr,
    textAlign: 'center',
    fontSize: 18,
    paddingRight: 0,
    fontFamily: Fonts.bold,
    letterSpacing: 0.36,
  },
  orderView1: {
    padding: 15,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.white_clr,
    borderColor: 'transparent',
    borderRadius: 8,
    borderWidth: 1,
  },
  horizontalView1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mainTxt: {
    fontSize: 14,
    fontFamily: Fonts.bold,
    color: Colors.wishlisttxt_clr,
  },
  subTxt: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    color: Colors.bottomtabinactive_clr,
  },
  deliverView: {
    backgroundColor: Colors.ratingview_clr,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliverTxt: {
    color: Colors.bannertxt_clr1,
    fontSize: 10,
    lineHeight: 26,
    letterSpacing: 0.2,
    fontFamily: Fonts.semiBold,
  },
  cancelView: {
    backgroundColor: Colors.cancelbg_clr,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelTxt: {
    color: Colors.app_clr,
    fontSize: 10,
    lineHeight: 26,
    letterSpacing: 0.2,
    fontFamily: Fonts.semiBold,
  },
  progressView: {
    backgroundColor: Colors.arjoipremium_clr,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressTxt: {
    color: Colors.app_clr,
    fontSize: 10,
    lineHeight: 26,
    letterSpacing: 0.2,
    fontFamily: Fonts.semiBold,
  },
  reorderView: {
    marginTop: 20.7,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 6,
  },
  reorderTxt: {
    color: Colors.yellow_clr,
    fontSize: 14,
    fontFamily: Fonts.semiBold,
  },
  helpTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.semiBold,
  },
  viewitemsView: {
    flexDirection: 'row',
  },
  viewitemsTxt: {
    fontFamily: Fonts.semiBold,
    fontSize: 14,
    color: Colors.app_clr,
  },
  image2: {
    marginLeft: 10,
    alignSelf: 'center',
  },
});

const MyAccount = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState(`You haven't entered any bio.`);
  let count = 0;
  const dispatch = useDispatch();
  const { PROFILEDATA, CODE401DATA, ORDERDATA } = useSelector((state) => state);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    navigation.goBack();
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch(loadProfileData());
      dispatch(loaderData(true));
      dispatch(loadOrderData());
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (CODE401DATA !== 0) {
      dispatch(loadLogoutData(navigation, 'error'));
    }
  }, [CODE401DATA]);

  useEffect(() => {
    if (PROFILEDATA !== '') {
      if (PROFILEDATA.success) {
        setUsername(
          `${PROFILEDATA.data.user.firstName} ${PROFILEDATA.data.user.lastName}`
        );
        setNumber(PROFILEDATA.data.user.mobile);
        setEmail(PROFILEDATA.data.user.userEmail);
        if (PROFILEDATA.data.user.bio === '') {
          setBio(`You haven't entered any bio.`);
        } else {
          setBio(PROFILEDATA.data.user.bio);
        }
      } else {
        setUsername('');
        setNumber('');
        setEmail('');
        setBio(`You haven't entered any bio.`);
      }
    } else {
      setUsername('');
      setNumber('');
      setEmail('');
      setBio(`You haven't entered any bio.`);
    }
  }, [PROFILEDATA]);

  const deleteArray = (item) => {
    count = 0;
    for (let i = 0; i < item.products.length; i++) {
      if (item.products[i].productId.delete) {
        count++;
      }
    }
  };

  const onReorderClick = (item) => {
    dispatch(loadReorderCartData(item.orderId, '', navigation));
    AsyncStorage.setItem('paymentstatus', 'false');
  };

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

            <Text style={styles.headerTxt}>{Messages.my_account_header}</Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('EditAccountScreen')}
              style={{ flex: 0 }}>
              <Image
                style={styles.image}
                source={require('../../assets/images/edit.png')}
              />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.bg}>
          <View style={[styles.horizontalView, { marginTop: 10 }]}>
            <Text style={styles.heading}>{username}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View
            style={[
              styles.horizontalView,
              { marginTop: 15, justifyContent: 'space-between' },
            ]}>
            <View style={styles.horizontalView}>
              <Image
                style={[styles.image1, { tintColor: Colors.wishlisttxt_clr }]}
                source={require('../../assets/images/number.png')}
              />
              <Text style={[styles.subHeading, { marginLeft: 8 }]}>
                {number}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => {
                dispatch(sendLoginOtpData({}));
                navigation.navigate('EnterNumberScreen', {
                  comeFrom: 'profile',
                  temporaryMobile: '',
                });
              }}>
              <Image
                style={[styles.image, { tintColor: Colors.wishlisttxt_clr }]}
                source={require('../../assets/images/edit.png')}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.horizontalLine} />

          <View style={[styles.horizontalView, { marginTop: 15 }]}>
            <Image
              style={styles.image1}
              source={require('../../assets/images/email.png')}
            />
            <Text style={[styles.subHeading, { marginLeft: 8 }]}>{email}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <TouchableOpacity
            onPress={() => navigation.navigate('ResetPasswordScreen')}>
            <Text style={styles.resetPassTxt}>{Messages.reset_password}</Text>
          </TouchableOpacity>

          <View style={[styles.horizontalView, { marginTop: 25 }]}>
            <Text style={styles.heading}>{Messages.bio}</Text>
          </View>

          <View style={styles.bioView}>
            <Text style={styles.bioText}>{bio}</Text>
          </View>

          <View style={styles.orderView}>
            <View style={styles.currentorderView}>
              <Text style={styles.currentorderText}>
                {Messages.current_order}
              </Text>
            </View>

            {ORDERDATA.length > 0 ? (
              ORDERDATA.slice(0, 1).map((item) => (
                <View key={item._id} style={styles.orderView1}>
                  <View style={styles.horizontalView1}>
                    <View style={{ flexDirection: 'row' }}>
                      <Text style={styles.mainTxt}>
                        {Messages.order_number}
                      </Text>
                      <Text style={styles.subTxt}>{item.orderId}</Text>
                    </View>

                    {item.isCancelled ? (
                      <View style={styles.cancelView}>
                        <Text style={styles.cancelTxt}>Cancelled</Text>
                      </View>
                    ) : item.isDelivered ? (
                      <View style={styles.deliverView}>
                        <Text style={styles.deliverTxt}>Delivered</Text>
                      </View>
                    ) : item.isShipped ? (
                      <View style={styles.deliverView}>
                        <Text style={styles.deliverTxt}>Shipped</Text>
                      </View>
                    ) : (
                      <View style={styles.progressView}>
                        <Text style={styles.progressTxt}>In Progress</Text>
                      </View>
                    )}
                  </View>

                  <View style={{ flexDirection: 'row', marginTop: 9 }}>
                    <Text style={styles.mainTxt}>{Messages.date1}</Text>
                    <Text style={styles.subTxt}>
                      {Moment(item.createdOn).format('MM/DD/YYYY')}
                    </Text>
                  </View>

                  <View style={{ flexDirection: 'row', marginTop: 9 }}>
                    <Text style={styles.mainTxt}>{Messages.order_total}</Text>
                    <Text style={styles.subTxt}>
                      {Messages.rupee_sign}
                      {item.total.toFixed(2)}
                    </Text>
                  </View>

                  <View style={[styles.horizontalView1, { marginTop: 9 }]}>
                    <View style={{ flexDirection: 'row' }}>
                      <Text style={styles.mainTxt}>{Messages.order_total}</Text>
                      <Text style={styles.subTxt}>
                        {Messages.rupee_sign}
                        {item.total.toFixed(2)}
                      </Text>
                    </View>

                    {!item.isDelivered &&
                    !item.isCancelled &&
                    item.products.findIndex((x) => x.isShipped) === -1 ? (
                      <TouchableOpacity
                        onPress={() =>
                          Alert.alert(
                            '',
                            Messages.alert_texts.order,
                            [
                              {
                                text: 'Cancel',
                                onPress: () => console.log('cancel pressed'),
                              },
                              {
                                text: 'OK',
                                onPress: () => {
                                  dispatch(loadCancelOrderData(item.orderId));
                                },
                              },
                            ],
                            { cancelable: false }
                          )
                        }>
                        <View style={styles.btnView}>
                          <Text style={styles.btnTxt}>Cancel</Text>
                        </View>
                      </TouchableOpacity>
                    ) : null}
                  </View>

                  <View style={{ flexDirection: 'row', marginTop: 9 }}>
                    <Text style={styles.mainTxt}>Discount : </Text>
                    <Text style={styles.subTxt}>
                      {Messages.rupee_sign}
                      {item.voucherCash.toFixed(2)}
                    </Text>
                  </View>

                  <View style={styles.reorderView}>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('OrderDetailsScreen', {
                          orderId: item.orderId,
                        })
                      }>
                      <View style={styles.viewitemsView}>
                        <Text style={styles.viewitemsTxt}>
                          {Messages.view_items}
                        </Text>
                        <Entypo
                          size={22}
                          color={Colors.app_clr}
                          name="chevron-down"
                          style={styles.image2}
                        />
                      </View>
                    </TouchableOpacity>

                    {deleteArray(item)}

                    {count > 0 ? (
                      <Text style={[styles.reorderTxt, { fontSize: 12 }]}>
                        {count > 1
                          ? `${count} ${'products are unavailable'}`
                          : `${count} ${'product is unavailable'}`}
                      </Text>
                    ) : (
                      <TouchableOpacity onPress={() => onReorderClick(item)}>
                        <Text style={styles.reorderTxt}>
                          {Messages.reorder}
                        </Text>
                      </TouchableOpacity>
                    )}

                    {/* <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('ReorderCheckoutScreen', {
                          orderId: item.orderId,
                        })
                      }>
                      <Text style={styles.reorderTxt}>{Messages.reorder}</Text>
                    </TouchableOpacity> */}
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.orderDetailsView}>
                <Text
                  style={[
                    styles.orderDetailsText,
                    { color: Colors.subheading_clr },
                  ]}>
                  {Messages.no_order_placed}
                </Text>

                <TouchableOpacity onPress={() => onBackPress()}>
                  <Text
                    style={[
                      styles.orderDetailsText,
                      { color: Colors.app_clr, marginTop: 5 },
                    ]}>
                    {Messages.start_shopping}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default MyAccount;

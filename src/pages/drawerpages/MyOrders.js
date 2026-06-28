/* eslint-disable no-plusplus */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable no-underscore-dangle */
/* eslint-disable global-require */
import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  TouchableOpacity,
  Text,
  Dimensions,
  StyleSheet,
  ScrollView,
  Platform,
  Alert,
  RefreshControl,
} from 'react-native';
import ShadowView from 'react-native-simple-shadow-view/src/ShadowView';
import Entypo from 'react-native-vector-icons/Entypo';
import { useDispatch, useSelector } from 'react-redux';
import Moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadLogoutData } from '../../actions/LogoutActions';
import { loadCancelOrderData, loadOrderData } from '../../actions/OrderActions';
import EmptyView from '../../components/EmptyView';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';
import { loadReorderCartData } from '../../actions/CartActions';
import loaderData from '../../actions/LoaderActions';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
  },
  bg: {
    backgroundColor: Colors.bg_clr,
    paddingTop: 20,
    paddingBottom: 5,
    paddingHorizontal: 12,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
  },
  shadowView: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    shadowColor: Colors.black_clr,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    ...Platform.select({
      ios: {
        shadowOpacity: 0.5,
      },
      android: {
        shadowOpacity: 1,
      },
    }),
    shadowRadius: 10,
    marginBottom: 20,
  },
  horizontalView: {
    flex: 1,
    flexDirection: 'row',
    borderColor: Colors.border_clr,
    borderRadius: 3,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 8,
    marginHorizontal: 20,
  },
  logo: {
    width: 10.6,
    height: 13,
    marginRight: 8,
  },
  verticalLine: {
    width: 2,
    height: '100%',
    backgroundColor: Colors.verticallinebg_clr,
  },
  filterView: {
    flex: 1,
    borderColor: Colors.border_clr,
    borderRadius: 5,
    borderWidth: 0.5,
    marginHorizontal: 20,
  },
  openfilterView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  filterTxt: {
    fontSize: 11,
    fontFamily: Fonts.medium,
    color: Colors.heading_clr,
    fontWeight: '500',
  },
  orderView1: {
    padding: 15,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.white_clr,
    borderColor: Colors.searchborder_clr,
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
  cover: {
    backgroundColor: 'rgba(0,0,0,.5)',
  },
  sheet: {
    position: 'absolute',
    top: Dimensions.get('window').height,
    left: 0,
    right: 0,
    height: '100%',
    justifyContent: 'flex-end',
  },
  popup: {
    backgroundColor: Colors.white_clr,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    maxHeight: '40%',
    flex: 1,
  },
  horizontalView3: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 15,
  },
  sortTxt: {
    fontSize: 16,
    fontFamily: Fonts.bold,
    letterSpacing: 0.56,
    color: Colors.header_clr,
    textAlign: 'center',
    marginLeft: 15,
  },
  clearTxt: {
    fontSize: 12,
    fontFamily: Fonts.semiBold,
    letterSpacing: 0.56,
    color: Colors.app_clr,
    textAlign: 'center',
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.line_clr,
    marginTop: 15,
  },
  verticalLine1: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.line_clr,
  },
  sortingDetails: {
    flexDirection: 'row',
    flex: 1,
  },
  filterType: {
    flex: 0.3,
    flexDirection: 'column',
    backgroundColor: Colors.bg_clr,
  },
  filterTypeDetails: {
    flex: 0.7,
    backgroundColor: Colors.white_clr,
  },
  filterTypeView: {
    padding: 15,
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderColor: Colors.line_clr,
  },
  filterTypeTxt: {
    fontFamily: Fonts.bold,
    fontSize: 14,
    lineHeight: 22,
  },
  horizontalView4: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: Colors.line_clr,
  },
  mainTxt1: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.onboardingtxt_clr,
    fontFamily: Fonts.regular,
  },
  subTxt1: {
    fontSize: 12,
    lineHeight: 22,
    color: Colors.searchborder_clr,
    fontFamily: Fonts.regular,
  },
  viewitemsView: {
    flexDirection: 'row',
  },
  viewitemsTxt: {
    fontFamily: Fonts.semiBold,
    fontSize: 14,
    color: Colors.app_clr,
  },
  image: {
    marginLeft: 10,
    alignSelf: 'center',
  },
  btnView: {
    backgroundColor: Colors.app_clr,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnTxt: {
    color: Colors.white_clr,
    fontSize: 10,
    lineHeight: 26,
    letterSpacing: 0.2,
    fontFamily: Fonts.semiBold,
  },
});

const MyOrders = ({ navigation }) => {
  let count = 0;
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();
  const { ORDERDATA, CODE401DATA } = useSelector((props) => props);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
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

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    navigation.goBack();
  };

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

  const onRefresh = () => {
    dispatch(loaderData(true));
    dispatch(loadOrderData());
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
        headerTxt="MY ORDERS"
      />

      {ORDERDATA.length > 0 ? (
        <ScrollView
          horizontal={false}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              // refresh control used for the Pull to Refresh
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
          style={styles.scrollView}>
          <View style={[styles.bg, { paddingBottom: 10 }]}>
            {ORDERDATA.map((item) => (
              <View key={item._id} style={{ flex: 1 }}>
                <ShadowView style={styles.shadowView}>
                  <View style={styles.orderView1}>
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

                    <View style={[styles.horizontalView1, { marginTop: 9 }]}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={styles.mainTxt}>
                          {Messages.order_total}
                        </Text>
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
                            isDelivered: item.isDelivered,
                            isShipped: item.isShipped,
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
                            style={styles.image}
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
                    </View>
                  </View>
                </ShadowView>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <EmptyView text="No orders found" />
      )}
    </View>
  );
};

export default MyOrders;

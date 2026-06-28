/* eslint-disable react/destructuring-assignment */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-shadow */
/* eslint-disable global-require */
import { useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  ScrollView,
  Image,
  Text,
  Platform,
  TouchableOpacity,
  TextInput,
  Alert,
  PermissionsAndroid,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Entypo from 'react-native-vector-icons/Entypo';
import RNFetchBlob from 'rn-fetch-blob';
import loaderData from '../actions/LoaderActions';
import { loadLogoutData } from '../actions/LogoutActions';
import {
  loadOrderByIdData,
  loadReturnOrderData,
} from '../actions/OrderActions';
import { loadAddRateReviewData } from '../actions/RateReviewActions';
import ErrorText from '../components/ErrorText';
import Header from '../components/Header';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';
import { loadProductDetailsData } from '../actions/ProductActions';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.white_clr,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.white_clr,
  },
  bg: {
    flex: 1,
    backgroundColor: Colors.white_clr,
    padding: 20,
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
  },
  orderView1: {
    flex: 1,
    padding: 15,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.categorybg_clr,
    borderColor: 'transparent',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 20,
  },
  imgView: {
    flex: 0.3,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  detailView: {
    flex: 0.7,
    marginLeft: 10,
  },
  orderidTxt: {
    fontSize: 13,
    color: Colors.onboardingtxt_clr,
    fontFamily: Fonts.regular,
  },
  nameTxt: {
    fontSize: 15,
    color: Colors.wishlisttxt_clr,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    // marginTop: 7.1,
  },
  weightTxt: {
    fontSize: 13,
    color: Colors.wishlistsubxt_clr,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    // marginTop: 5.8,
  },
  horizontalView2: {
    flexDirection: 'row',
    marginTop: 7.3,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offerpriceTxt: {
    fontSize: 16,
    color: Colors.header_clr,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  actualpriceView: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  actualpriceTxt: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    textAlign: 'center',
    color: Colors.delete_clr,
    fontSize: 10,
    fontFamily: Fonts.medium,
    marginLeft: 9.9,
    fontWeight: '500',
  },
  detailTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 12,
    fontFamily: Fonts.regular,
    marginBottom: 10,
    marginTop: 10,
  },
  deliverydate: {
    color: Colors.addtowishlisttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  helpTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.bold,
    textAlign: 'center',
    marginTop: 20,
  },
  addressView: {
    borderColor: Colors.border_clr,
    borderWidth: 1,
    borderRadius: 3,
    width: '100%',
    alignSelf: 'baseline',
    backgroundColor: Colors.white_clr,
    marginTop: 20,
    padding: 15,
  },
  name: {
    color: Colors.wishlisttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.extraBold,
    lineHeight: 26,
    letterSpacing: 0.28,
    marginBottom: 5,
  },
  address: {
    color: Colors.onboardingtxt_clr,
    fontSize: 14,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    letterSpacing: 0.28,
  },
  number: {
    color: Colors.wishlisttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.semiBold,
    lineHeight: 20,
    letterSpacing: 0.28,
  },
  billdetails: {
    backgroundColor: Colors.categorybg_clr,
    borderTopColor: Colors.yellow_clr,
    borderBottomColor: Colors.yellow_clr,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    paddingHorizontal: 28,
    paddingVertical: 16,
    marginTop: 10,
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  horizontalLine: {
    width: '100%',
    height: 0.5,
    backgroundColor: Colors.favimg_clr,
    marginTop: 7,
    marginBottom: 7,
  },
  mainTxt: {
    fontWeight: '300',
    fontSize: 14,
    lineHeight: 17.57,
    color: Colors.drawerfootertxt_clr,
    fontFamily: Fonts.regular,
  },
  mainTxt1: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 22.59,
    color: Colors.drawerfootertxt_clr,
    fontFamily: Fonts.regular,
  },
  subTxt: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 22.59,
    color: Colors.freetxt_clr,
    fontFamily: Fonts.regular,
  },
  reviewTxt: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    lineHeight: 22.5,
    color: Colors.viewitems_clr,
  },
  ratingTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.medium,
  },
  horizontalView1: { flexDirection: 'row', height: 40, marginTop: 20 },
  inputView: {
    flex: 0.7,
    borderColor: Colors.line_clr,
    borderWidth: 1,
    borderRadius: 6,
    marginRight: 5,
    paddingLeft: 12,
    justifyContent: 'center',
  },
  inputTxt: {
    fontSize: 13,
    lineHeight: 15,
    fontFamily: Fonts.regular,
    letterSpacing: 0.56,
    textAlign: 'left',
  },
  btnView: {
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.app_clr,
    borderColor: 'transparent',
    borderWidth: 1,
    borderRadius: 6,
    marginLeft: 5,
  },
  btnTxt: {
    color: Colors.white_clr,
    fontSize: 13,
    fontFamily: Fonts.medium,
    lineHeight: 15,
  },
  star: {
    width: 30,
    height: 30,
    marginRight: 15,
  },
  supportTxt: {
    fontFamily: Fonts.regular,
    fontSize: 17,
    lineHeight: 22.5,
    color: Colors.supporttxt_clr,
    textAlign: 'center',
    paddingVertical: 20,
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
  returnView: {
    backgroundColor: Colors.app_clr,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
    alignSelf: 'flex-end',
  },
  returnTxt: {
    color: Colors.white_clr,
    fontSize: 10,
    lineHeight: 26,
    letterSpacing: 0.2,
    fontFamily: Fonts.semiBold,
  },
  statusTxt: {
    color: Colors.onboardingtxt_clr,
    letterSpacing: 0.2,
    alignSelf: 'flex-end',
    fontFamily: Fonts.medium,
    fontSize: 12,
    lineHeight: 22.5,
  },
  unavailableTxt: {
    color: Colors.delete_clr,
    fontSize: 10,
    fontFamily: Fonts.medium,
  },
  invoiceView: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  invoice: {
    fontSize: 14,
    lineHeight: 18,
    fontFamily: Fonts.medium,
    color: Colors.black_clr,
    alignSelf: 'flex-start',
  },
});

const OrderDetails = (props) => {
  const route = useRoute();
  const { orderId, isDelivered, isShipped } = route.params;
  const [reviewShow, setReviewShow] = useState(false);
  const [review, setReview] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [bgClr1, setBgClr1] = useState(Colors.star_clr);
  const [bgClr2, setBgClr2] = useState(Colors.star_clr);
  const [bgClr3, setBgClr3] = useState(Colors.star_clr);
  const [bgClr4, setBgClr4] = useState(Colors.star_clr);
  const [bgClr5, setBgClr5] = useState(Colors.star_clr);
  const [rating, setRating] = useState(0);
  const [productId, setProductId] = useState('');
  const dispatch = useDispatch();
  const { ORDERBYIDDATA, CODE401DATA } = useSelector((props) => props);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      dispatch(loadOrderByIdData(orderId));
    });

    return unsubscribe;
  }, [props.navigation]);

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

  const onStarClick = (value) => {
    setRating(value);
    if (value === 1) {
      setBgClr1(Colors.yellow_clr);
      setBgClr2(Colors.star_clr);
      setBgClr3(Colors.star_clr);
      setBgClr4(Colors.star_clr);
      setBgClr5(Colors.star_clr);
    } else if (value === 2) {
      setBgClr1(Colors.yellow_clr);
      setBgClr2(Colors.yellow_clr);
      setBgClr3(Colors.star_clr);
      setBgClr4(Colors.star_clr);
      setBgClr5(Colors.star_clr);
    } else if (value === 3) {
      setBgClr1(Colors.yellow_clr);
      setBgClr2(Colors.yellow_clr);
      setBgClr3(Colors.yellow_clr);
      setBgClr4(Colors.star_clr);
      setBgClr5(Colors.star_clr);
    } else if (value === 4) {
      setBgClr1(Colors.yellow_clr);
      setBgClr2(Colors.yellow_clr);
      setBgClr3(Colors.yellow_clr);
      setBgClr4(Colors.yellow_clr);
      setBgClr5(Colors.star_clr);
    } else if (value === 5) {
      setBgClr1(Colors.yellow_clr);
      setBgClr2(Colors.yellow_clr);
      setBgClr3(Colors.yellow_clr);
      setBgClr4(Colors.yellow_clr);
      setBgClr5(Colors.yellow_clr);
    }
  };

  const onReviewClick = (productId) => {
    setReviewShow(true);
    setProductId(productId);
    setRating(0);
    setBgClr1(Colors.star_clr);
    setBgClr2(Colors.star_clr);
    setBgClr3(Colors.star_clr);
    setBgClr4(Colors.star_clr);
    setBgClr5(Colors.star_clr);
    setReview('');
    setReviewError('');
  };

  const submitReviewDetails = () => {
    setReviewShow(false);
    dispatch(loaderData(true));
    dispatch(loadAddRateReviewData(productId, rating, review, orderId));
  };

  const onSubmitClick = () => {
    if (rating === 0) {
      setReviewError('Please give rating');
    } else {
      setReviewError('');
      submitReviewDetails();
    }
  };

  const onProductSelect = (item) => {
    if (!item.productId.delete) {
      dispatch(loadProductDetailsData(item.productId.slug));
      props.navigation.navigate('ProductDetailsScreen', {
        slug: item.productId.slug,
      });
    }
  };

  const downloadInvoice = () => {
    // const pdfUrl =
    //   'https://arjoi-assets.s3.ap-south-1.amazonaws.com/Invoice/feOVl8.pdf';
    const pdfUrl = ORDERBYIDDATA.data.invoiceLink;
    const { config, fs } = RNFetchBlob;
    const { PictureDir } = fs.dirs; // this is the pictures directory. You can check the available directories in the wiki.
    const options = {
      fileCache: true,
      addAndroidDownloads: {
        // Related to the Android only
        useDownloadManager: true, // setting it to true will use the device's native download manager and will be shown in the notification bar.
        notification: true,
        path: `${PictureDir}/Invoice-${ORDERBYIDDATA.data.orderId}.pdf`, // this is the path where your downloaded file will live in
        description: 'Downloaded Invoice',
      },
    };
    config(options)
      .fetch('GET', pdfUrl)
      .then((res) => {
        // Showing alert after successful downloading
        console.log('invoice response ----------------> ', JSON.stringify(res));
        Alert.alert('', 'Invoice downloaded successfully.');
      });
  };

  const permissionCheck = () => {
    console.log('invoice link: ', ORDERBYIDDATA.data.invoiceLink);
    // Function to check the platform
    // If iOS the start downloading
    // If Android then ask for runtime permission
    if (Platform.OS === 'ios') {
      downloadInvoice();
    } else {
      try {
        PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'storage title',
            message: 'storage_permission',
          }
        ).then((granted) => {
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            // Once user grant the permission start downloading
            console.log('Storage Permission Granted.');
            downloadInvoice();
          } else {
            // If permission denied then show alert 'Storage Permission Not Granted'
            Alert.alert('storage_permission');
          }
        });
      } catch (err) {
        // To handle permission related issue
        console.log('error', err);
      }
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
        headerTxt="MY ORDERS"
      />

      {ORDERBYIDDATA.success && (
        <ScrollView
          horizontal={false}
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}>
          <View style={styles.bg}>
            <Text style={styles.mainTxt}>{Messages.ITEMS}</Text>

            <ScrollView horizontal={false} showsVerticalScrollIndicator={false}>
              {ORDERBYIDDATA.data.products.map((item) => (
                <TouchableOpacity
                  key={item.productId._id}
                  onPress={() => onProductSelect(item)}>
                  <View key={item.productId._id} style={styles.orderView1}>
                    <View style={{ flexDirection: 'row', flex: 1 }}>
                      <View style={styles.imgView}>
                        {item.productId.selectedVariant &&
                        item.productId.selectedVariant.imageUrls.length ? (
                          <Image
                            style={styles.image}
                            source={{
                              uri:
                                item.productId.selectedVariant.imageUrls[0].url,
                            }}
                            resizeMode="contain"
                          />
                        ) : item.productId.productCatalogue.imageUrls.length ? (
                          <Image
                            style={styles.image}
                            source={{
                              uri:
                                item.productId.productCatalogue.imageUrls[0]
                                  .url,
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
                        <View style={styles.horizontalView}>
                          <Text style={styles.orderidTxt}>
                            Order ID - {orderId}
                          </Text>

                          {!item.isReturn ? (
                            <>
                              {item.isCancelled ? (
                                <View style={styles.cancelView}>
                                  <Text style={styles.cancelTxt}>
                                    Cancelled
                                  </Text>
                                </View>
                              ) : item.isDelivered ? (
                                <View style={styles.deliverView}>
                                  <Text style={styles.deliverTxt}>
                                    Delivered
                                  </Text>
                                </View>
                              ) : item.isShipped ? (
                                <View style={styles.deliverView}>
                                  <Text style={styles.deliverTxt}>Shipped</Text>
                                </View>
                              ) : (
                                <View style={styles.progressView}>
                                  <Text style={styles.progressTxt}>
                                    In Progress
                                  </Text>
                                </View>
                              )}
                            </>
                          ) : null}
                        </View>

                        <Text
                          style={styles.nameTxt}
                          numberOfLines={2}
                          ellipsizeMode="tail">
                          {item.productId.productCatalogue.name}
                        </Text>

                        {item.productId.delete && (
                          <Text style={styles.unavailableTxt}>
                            Currently Unavailable
                          </Text>
                        )}

                        <View style={styles.horizontalView2}>
                          <View style={styles.actualpriceView}>
                            <Text style={styles.offerpriceTxt}>
                              {Messages.rupee_sign}
                              {item.price} X {item.quantity}
                            </Text>
                          </View>

                          {item.productId !== null &&
                          item.productId.canReview &&
                          item.isDelivered &&
                          !item.isReturn ? (
                            <TouchableOpacity
                              onPress={() =>
                                onReviewClick(item.productId.productId)
                              }>
                              <Text style={styles.reviewTxt}>
                                {Messages.ratenreview}
                              </Text>
                            </TouchableOpacity>
                          ) : null}
                        </View>

                        {item.returnDays > 0 ? (
                          item.isDelivered ? (
                            !item.isReturn ? (
                              <TouchableOpacity
                                onPress={() =>
                                  Alert.alert(
                                    '',
                                    Messages.alert_texts.return,
                                    [
                                      {
                                        text: 'Cancel',
                                        onPress: () =>
                                          console.log('cancel pressed'),
                                      },
                                      {
                                        text: 'OK',
                                        onPress: () => {
                                          dispatch(
                                            loadReturnOrderData(
                                              orderId,
                                              item.productId._id
                                            )
                                          );
                                        },
                                      },
                                    ],
                                    { cancelable: false }
                                  )
                                }>
                                <View style={styles.returnView}>
                                  <Text style={styles.returnTxt}>Return</Text>
                                </View>
                              </TouchableOpacity>
                            ) : (
                              <Text style={styles.statusTxt}>
                                Return Status: {item.returnStatus}
                              </Text>
                            )
                          ) : null
                        ) : (
                          <Text style={styles.statusTxt}>
                            Product not returnable
                          </Text>
                        )}
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {reviewShow && (
              <>
                <View style={styles.horizontalLine} />

                <View style={{ paddingHorizontal: 20 }}>
                  <Text style={styles.ratingTxt}>Rate this Product</Text>

                  <View style={styles.horizontalView1}>
                    <TouchableOpacity onPress={() => onStarClick(1)}>
                      <Image
                        style={[styles.star, { tintColor: bgClr1 }]}
                        source={require('../assets/images/star.png')}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => onStarClick(2)}>
                      <Image
                        style={[styles.star, { tintColor: bgClr2 }]}
                        source={require('../assets/images/star.png')}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => onStarClick(3)}>
                      <Image
                        style={[styles.star, { tintColor: bgClr3 }]}
                        source={require('../assets/images/star.png')}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => onStarClick(4)}>
                      <Image
                        style={[styles.star, { tintColor: bgClr4 }]}
                        source={require('../assets/images/star.png')}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => onStarClick(5)}>
                      <Image
                        style={[styles.star, { tintColor: bgClr5 }]}
                        source={require('../assets/images/star.png')}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.horizontalView1}>
                    <View style={styles.inputView}>
                      <TextInput
                        placeholder="Share Your Feedback"
                        placeholderTextColor={Colors.txtinputhint_clr}
                        style={styles.inputTxt}
                        value={review}
                        keyboardType="default"
                        returnKeyType="done"
                        autoCapitalize="none"
                        autoCorrect={false}
                        onChangeText={(review) => {
                          setReview(review);
                          setReviewError('');
                        }}
                      />
                    </View>

                    <TouchableOpacity
                      style={styles.btnView}
                      onPress={() => onSubmitClick()}>
                      <View>
                        <Text style={styles.btnTxt}>Submit</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                  {reviewError !== '' && <ErrorText text={reviewError} />}
                </View>
              </>
            )}

            {/* <View style={styles.addressView}>
            <Text style={styles.name}>Shashank Mishra</Text>
            <Text style={styles.address}>
              House No. 888, Sector 55, Gurugram, Haryana,{'\n'}Pincode 122006
            </Text>
            <View style={{ flexDirection: 'row', marginBottom: 5 }}>
              <Text style={styles.number}>Phone Number </Text>
              <Text style={styles.address}>00-55525666</Text>
            </View>
          </View> */}
          </View>

          {isDelivered && isShipped && (
            <>
              <View style={styles.horizontalLine} />

              <TouchableOpacity onPress={() => permissionCheck()}>
                <View style={styles.invoiceView}>
                  <Text style={styles.invoice}>Invoice Download</Text>

                  <Entypo
                    size={23}
                    color={Colors.app_clr}
                    name="chevron-right"
                  />
                </View>
              </TouchableOpacity>
            </>
          )}

          <View style={styles.billdetails}>
            <View style={styles.horizontalView}>
              <Text style={styles.mainTxt}>
                {Messages.item_total}({ORDERBYIDDATA.data.products.length})
              </Text>
              <Text style={styles.mainTxt}>
                {Messages.rupee_sign}
                {ORDERBYIDDATA.data.amount}
              </Text>
            </View>

            <View style={styles.horizontalLine} />

            <View style={styles.horizontalView}>
              <Text style={styles.mainTxt}>{Messages.discount}</Text>
              <Text style={styles.mainTxt}>-{Messages.rupee_sign}0</Text>
            </View>

            <View style={styles.horizontalLine} />

            <View style={styles.horizontalView}>
              <Text style={styles.mainTxt}>{Messages.delivery_charges}</Text>
              <Text style={styles.mainTxt}>{Messages.rupee_sign}0</Text>
            </View>

            <View style={styles.horizontalLine} />

            <View style={styles.horizontalView}>
              <Text style={styles.mainTxt1}>{Messages.total_paid_amt}</Text>
              <Text style={styles.subTxt}>
                {Messages.rupee_sign}
                {ORDERBYIDDATA.data.total.toFixed(2)}
              </Text>
            </View>
          </View>

          {/* <Text style={styles.supportTxt}>{Messages.support}</Text> */}
        </ScrollView>
      )}
    </View>
  );
};

export default OrderDetails;

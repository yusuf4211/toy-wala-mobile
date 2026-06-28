/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable no-underscore-dangle */
/* eslint-disable global-require */
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Platform,
  TouchableOpacity,
  Alert,
  RefreshControl
} from 'react-native';
import ShadowView from 'react-native-simple-shadow-view/src/ShadowView';
import { useDispatch, useSelector } from 'react-redux';
import { loadAddCartData } from '../../actions/CartActions';
import loaderData from '../../actions/LoaderActions';
import { loadLogoutData } from '../../actions/LogoutActions';
import { loadProductDetailsData } from '../../actions/ProductActions';
import {
  loadAddWishlistData,
  loadWishlistData
} from '../../actions/WishlistActions';
import EmptyView from '../../components/EmptyView';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';

const styles = StyleSheet.create({
  background: {
    flex: 1
  },
  bg: {
    flex: 1,
    paddingHorizontal: 20
    //  paddingTop: 20,
  },
  scrollView: { flex: 1, backgroundColor: Colors.bg_clr },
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
    height: '100%'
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
    fontWeight: '600'
  },
  deleteImg: {
    tintColor: Colors.delete_clr,
    width: 14,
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
  noStockTxt: {
    fontSize: 10,
    color: Colors.delete_clr,
    fontFamily: Fonts.bold,
    letterSpacing: 0.4
  }
});

const MyWishlist = ({ navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();
  const { WISHLISTDATA, CODE401DATA } = useSelector((state) => state);

  useEffect(() => {
    dispatch(loaderData(true));
    dispatch(loadWishlistData());
  }, []);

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

  const onRefresh = () => {
    dispatch(loaderData(false));
    dispatch(loadWishlistData());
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
        headerTxt={Messages.my_wishlist_header}
      />

      <View style={styles.background}>
        {WISHLISTDATA.length > 0 ? (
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
            style={styles.scrollView}
          >
            <View style={[styles.background, { marginTop: 20 }]}>
              {WISHLISTDATA.map((item) => (
                <TouchableOpacity
                  key={item._id}
                  onPress={() => {
                    dispatch(loadProductDetailsData(item.slug));
                    navigation.navigate('ProductDetailsScreen', {
                      slug: item.slug
                    });
                  }}
                >
                  <View style={styles.bg}>
                    <View style={{ flex: 1 }}>
                      <ShadowView style={styles.shadowView}>
                        <View style={styles.horizontalView}>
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
                            <View style={styles.horizontalView1}>
                              <Text
                                style={styles.nameTxt}
                                numberOfLines={2}
                                ellipsizeMode="tail"
                              >
                                {item.catalogueName}
                              </Text>
                              <TouchableOpacity
                                onPress={() =>
                                  Alert.alert(
                                    '',
                                    Messages.alert_texts.wishlist,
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
                                            loadAddWishlistData(
                                              [item.productId],
                                              'wishlist',
                                              ''
                                            )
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
                            </View>
                            {item.selectedVariant.variant
                              .slice(0, 2)
                              .map((item1) => (
                                <Text key={item1._id} style={styles.weightTxt}>
                                  {item1.parentVariant.variantName} -{' '}
                                  {item1.value}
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
                                  <Text style={styles.noStockTxt}>
                                    Out of Stock
                                  </Text>
                                </View>
                              )}
                            </View>
                          </View>
                        </View>
                      </ShadowView>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        ) : (
          <EmptyView text="You haven't added any products yet." />
        )}
      </View>
    </View>
  );
};

export default MyWishlist;

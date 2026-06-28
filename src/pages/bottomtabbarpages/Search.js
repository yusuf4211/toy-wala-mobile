/* eslint-disable no-nested-ternary */
/* eslint-disable no-underscore-dangle */
/* eslint-disable radix */
/* eslint-disable no-shadow */
/* eslint-disable global-require */
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Keyboard,
  FlatList,
  Platform
} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import ShadowView from 'react-native-simple-shadow-view/src/ShadowView';
import { useDispatch, useSelector } from 'react-redux';
import { loadAddCartData } from '../../actions/CartActions';
import loaderData from '../../actions/LoaderActions';
import {
  loadProductDetailsData,
  loadSearchData
} from '../../actions/ProductActions';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';
import { loadLogoutData } from '../../actions/LogoutActions';

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 1,
    backgroundColor: Colors.bg_clr
  },
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr
  },
  bg: {
    flex: 1,
    paddingTop: 20,
    paddingBottom: 5
  },
  searchView: {
    backgroundColor: Colors.bg_clr,
    height: 37.9,
    borderColor: Colors.searchborder_clr,
    borderWidth: 1,
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingLeft: 15.3,
    marginHorizontal: 20
  },
  inputView: {
    flex: 0.9,
    color: Colors.onboardingtxt_clr,
    fontSize: 12,
    fontFamily: Fonts.regular,
    marginLeft: 12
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
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 10
  },
  horizontalView1: {
    flexDirection: 'row',
    backgroundColor: Colors.categorybg_clr,
    padding: 20,
    width: '100%',
    alignSelf: 'baseline',
    borderColor: 'transparent',
    borderRadius: 8,
    borderWidth: 1
  },
  imgView: {
    flex: 0.4
  },
  image: {
    width: '100%',
    height: '100%'
  },
  detailView: {
    flex: 0.6,
    marginLeft: 20
  },
  nameTxt: {
    fontSize: 14,
    color: Colors.wishlisttxt_clr,
    fontFamily: Fonts.semiBold,
    fontWeight: '600'
  },
  weightTxt: {
    fontSize: 11,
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
    fontSize: 15,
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
    color: Colors.bottomtabinactive_clr,
    fontSize: 10,
    fontFamily: Fonts.medium,
    marginLeft: 9.9,
    fontWeight: '500'
  },
  buttonView: {
    backgroundColor: Colors.app_clr,
    marginTop: 16.5,
    padding: 8.4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    width: 128.3
  },
  buttonTxt: {
    fontSize: 10,
    color: Colors.white_clr,
    fontFamily: Fonts.bold,
    letterSpacing: 0.4
  },
  emptyBg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  searchImg: {
    width: 220,
    height: 145,
    alignSelf: 'center'
  },
  noresultTxt: {
    marginTop: 30,
    color: Colors.wishlisttxt_clr,
    fontSize: 20,
    fontFamily: Fonts.bold,
    lineHeight: 30.5,
    textAlign: 'center'
  },
  tryTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 16,
    fontFamily: Fonts.regular,
    lineHeight: 30,
    textAlign: 'center'
  },
  discountView: {
    width: 44,
    // backgroundColor: Colors.discountbg_clr,
    backgroundColor: Colors.app_clr,

     
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center'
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

const Search = (props) => {
  const [searchTxt, setSearchTxt] = useState('');
  const [productResponse, setProductResponse] = useState([]);
  const [masterDataSource, setMasterDataSource] = useState([]);
  const [count, setCount] = useState(0);
  const [
    onEndReachedCalledDuringMomentum,
    setonEndReachedCalledDuringMomentum
  ] = useState(true);
  const onMomentumScrollBegin = () => setonEndReachedCalledDuringMomentum(true);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { PRODUCTDATA, CODE401DATA } = useSelector((props) => props);

  useEffect(() => {
    dispatch(loaderData(true));
    dispatch(loadSearchData(searchTxt, count));
  }, []);

  useEffect(() => {
    if (PRODUCTDATA.length > 0) {
      setProductResponse(PRODUCTDATA);
      setMasterDataSource(PRODUCTDATA);
    } else {
      setProductResponse([]);
      setMasterDataSource([]);
    }
  }, [PRODUCTDATA]);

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

  const searchProduct = (text) => {
    setSearchTxt(text);

    if (text.length > 2) {
      setCount(0);
      // dispatch(loaderData(true));
      dispatch(loadSearchData(text, 0));
    } else if (text.length === 2) {
      setCount(0);
      dispatch(loadSearchData('', 0));
    }
  };

  const renderItem = ({ item }) => (
    <View key={Math.random(1000)} style={{ flex: 1 }}>
      <TouchableOpacity
        onPress={() => {
          dispatch(loadProductDetailsData(item.slug));
          props.navigation.navigate('ProductDetailsScreen', {
            slug: item.slug
          });
        }}
      >
        <ShadowView style={styles.shadowView}>
          <View style={styles.horizontalView1}>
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
                  source={require('../../assets/images/no_img.jpg')}
                  resizeMode="contain"
                />
              )}
            </View>
            <View style={styles.detailView}>
              <Text
                style={styles.nameTxt}
                numberOfLines={2}
                ellipsizeMode="tail"
              >
                {item.catalogueName}
              </Text>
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

              {item.stock > 0 ? (
                <View
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      dispatch(loaderData(true));
                      dispatch(loadAddCartData(item._id, 1));
                    }}
                  >
                    <View style={styles.buttonView}>
                      <Text style={styles.buttonTxt}>{Messages.add}</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              ) : (
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    marginTop: 15
                  }}
                >
                  <Text style={styles.noStockTxt}>Out of Stock</Text>
                </View>
              )}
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
      setLoading(true);

      const countVal = count + 10;
      // const totCountVal = Number(totCount - (totCount % 10));
      // console.log(`count val :${countVal}`);
      setCount(countVal);
      dispatch(loadSearchData(searchTxt, countVal));
      // if (countVal <= totCountVal) {
      //   setCount(countVal);
      //   dispatch(loadSearchData(searchTxt, countVal));
      // }
    }
  };

  const renderFooter = () =>
    loading || onEndReachedCalledDuringMomentum ? (
      <View>
        <ActivityIndicator size="large" color={Colors.app_clr} />
      </View>
    ) : null;

  return (
    <View style={styles.background}>
      <Header
        type="drawerHeader"
        onPress={() => openDrawer()}
        headerTxt={Messages.search}
      />

      <View style={styles.bg}>
        <View style={styles.searchView}>
          <EvilIcons
            name="search"
            color={Colors.onboardingtxt_clr}
            size={24}
            style={{ flex: 0.1 }}
          />
          <TextInput
            style={styles.inputView}
            underlineColorAndroid="rgba(0,0,0,0)"
            placeholder={Messages.search_here_product}
            placeholderTextColor="#999999"
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            value={searchTxt}
            onChangeText={(searchTxt) => searchProduct(searchTxt)}
            // onSubmitEditing={Keyboard.dismiss}
          />
        </View>

        {productResponse.length > 0 ? (
          <FlatList
            data={productResponse}
            renderItem={renderItem}
            // renderItem={({ item }) => <ProductRenderItem item={item} />}
            // renderItem={({ item }) => <RenderItem item={item} />}
            keyExtractor={(s) => Math.random().toString(12).substring(0)}
            showsVerticalScrollIndicator={false}
            bounces={false}
            onEndReached={productResponse.length % 10 === 0 ? loadMoreData : ''}
            onEndReachedThreshold={0.01} // if 90% scrolled, calls the function
            ListFooterComponent={
              productResponse.length % 10 === 0 ? renderFooter : ''
            }
            onMomentumScrollBegin={() => onMomentumScrollBegin()}
          />
        ) : (
          <View style={styles.emptyBg}>
            <Image
              style={styles.searchImg}
              source={require('../../assets/images/searchnull.png')}
              resizeMode="contain"
            />

            <Text style={styles.noresultTxt}>{Messages.not_found_result}</Text>
            <Text style={styles.tryTxt}>{Messages.try_something}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default Search;

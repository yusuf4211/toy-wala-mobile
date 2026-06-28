/* eslint-disable no-nested-ternary */
/* eslint-disable radix */
/* eslint-disable no-underscore-dangle */
/* eslint-disable global-require */
/* eslint-disable react/destructuring-assignment */
import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  Text,
  Platform,
  TouchableOpacity
} from 'react-native';
import ShadowView from 'react-native-simple-shadow-view/src/ShadowView';
import { useDispatch } from 'react-redux';
import { loadAddCartData } from '../actions/CartActions';
import loaderData from '../actions/LoaderActions';
import { loadProductDetailsData } from '../actions/ProductActions';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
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
    marginBottom: 20,
    marginTop: 12.1,
    marginLeft: 5,
    marginRight: 5
  },
  productView: {
    // flex: 1,
    // height: undefined,
    height: 270,
    flexDirection: 'column',
    justifyContent: 'center',
    borderColor: Colors.white_clr,
    backgroundColor: Colors.white_clr,
    borderRadius: 6,
    borderWidth: 1
  },
  productimgView: {
    // height: 73.2,
    // justifyContent: 'center',
    // alignItems: 'center',
    // marginTop: 10,
    // marginLeft: 29.3,
    // marginRight: 29.3,

  height: 100, // gave this height in order to show full image and will have to check any pImage greater than given height
    // width: '100%',
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15
  },
  productimg: {
    // width: 75,
    // height: 73.2,
    // alignSelf: 'center',

    width: 135,
    height: '100%'
  },
  discountView: {
    
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 3,
    borderColor: 'transparent',
    alignSelf: 'flex-start',
    width: 47.5,
    height: 20.5,
    marginLeft: 8.6,
    marginTop: 5
  },
  discountTxt: {
    fontSize: 9,
    color: Colors.white_clr,
    fontFamily: Fonts.semiBold
  },
  horizontalLine: {
    backgroundColor: Colors.favimg_clr,
    width: '100%',
    height: 0.8,
    marginVertical: 7
  },
  nameTxt: {
    fontSize: 12,
    lineHeight: 22,
    color: Colors.wishlisttxt_clr,
    fontFamily: Fonts.regular,
    paddingHorizontal: 8.6,
    width: 150
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8.6
  },
  originalTxt: {
    fontSize: 10,
    lineHeight: 22,
    color: Colors.supporttxt_clr,
    fontFamily: Fonts.regular,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    textAlign: 'center'
  },
  actualTxt: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.actualtxt_clr,
    fontFamily: Fonts.semiBold
  },
  btnView: {
    backgroundColor: Colors.app_clr,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginLeft: 18.1,
    marginRight: 22,
    height: 30,
    marginBottom: 10
  },
  btnTxt: {
    color: Colors.white_clr,
    fontSize: 12,
    textAlign: 'center',
    fontFamily: Fonts.bold
  },
  stockView: {
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginLeft: 18.1,
    marginRight: 22,
    height: 30,
    marginBottom: 10
  },
  noStockTxt: {
    fontSize: 10,
    color: Colors.delete_clr,
    fontFamily: Fonts.bold,
    letterSpacing: 0.4
  },
  infoProduct:{
    width:165,height:45,
  }
});

const ProductListing = (props) => {
  const dispatch = useDispatch();

  return (
    <>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {props.productlist.map((item) => (
          <>
            {item.stock > 0 && (
              <TouchableOpacity
                key={item._id}
                onPress={() => {
                  dispatch(loadProductDetailsData(item?.slug));
                  props.navigation.navigate('ProductDetailsScreen', {
                    slug: item?.slug
                  });
                }}
              >
                <ShadowView style={styles.shadowView}>
                  <View style={styles.productView}>
                    <View style={styles.productimgView}>
                      {item.selectedVariant &&
                      item.selectedVariant.imageUrls.length ? (
                        <Image
                          style={styles.productimg}
                          source={{
                            uri: item.selectedVariant.imageUrls[0].url
                          }}
                          resizeMode="contain"
                        />
                   
                      ) : 
                      item.productCatalogue.imageUrls.length ? (
                        <Image
                          style={styles.productimg}
                          source={{
                            uri: item.productCatalogue.imageUrls[0].url
                          }}
                          resizeMode="contain"
                        />
                      ) 
                      : 
                      (

                        <Image
                          style={styles.productimg}
                          source={require('../assets/images/no_img.jpg')}
                          resizeMethod="scale"
                          resizeMode="contain"
                        />
                      )}
                    </View>

   
                      <View style={{...styles.discountView, backgroundColor:item.mrp != item.price ? Colors.app_clr:"white"}}>
                          {item.mrp != item.price && ( <Text style={styles.discountTxt}>
                          -
                          {Math.abs(
                            parseInt(((item.mrp - item.price) / item.mrp) * 100)
                          )}
                          %
                        </Text>)}
                      </View>
            
                    <View style={styles.horizontalLine} />
                   <View style={styles.infoProduct}>
                    <Text
                      style={styles.nameTxt}
                      ellipsizeMode="tail"
                      lineBreakMode="middle"
                      numberOfLines={2}
                    >
                      {item.productCatalogue.name}
                    </Text>
                    </View>

                    <View style={styles.horizontalView}>
                      {item.mrp != item.price && (
                        <Text style={styles.originalTxt}>
                          {Messages.rupee_sign}
                          {item.mrp}
                        </Text>
                      )}

                      <Text style={styles.actualTxt}>
                        {Messages.rupee_sign}
                        {item.price}
                      </Text>
                    </View>

                    {item.stock > 0 ? (
                      <TouchableOpacity
                        onPress={() => {
                          dispatch(loaderData(true));
                          dispatch(loadAddCartData(item._id, 1));
                        }}
                      >
                        <View style={styles.btnView}>
                          <Text style={styles.btnTxt}>{Messages.add}</Text>
                        </View>
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.stockView}>
                        <Text style={styles.noStockTxt}>Out of Stock</Text>
                      </View>
                    )}
                  </View>
                </ShadowView>
              </TouchableOpacity>
            )}
          </>
        ))}
      </ScrollView>
    </>
  );
};

export default ProductListing;

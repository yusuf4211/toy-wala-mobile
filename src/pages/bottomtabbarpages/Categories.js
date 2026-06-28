/* eslint-disable no-underscore-dangle */
/* eslint-disable react/jsx-curly-newline */
/* eslint-disable global-require */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Platform
} from 'react-native';
import ShadowView from 'react-native-simple-shadow-view/src/ShadowView';
import { useDispatch, useSelector } from 'react-redux';
import { loadSubcategoryData } from '../../actions/CategoryActions';
import EmptyView from '../../components/EmptyView';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 1,
    paddingBottom: 80.6,
    backgroundColor: Colors.bg_clr
  },
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr
  },
  bg: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 17
  },
  mainTxt: {
    fontSize: 18,
    fontFamily: Fonts.bold,
    color: Colors.wishlisttxt_clr,
    lineHeight: 22,
    marginLeft: 3,
    marginBottom: 18.9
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
    flexDirection: 'column',
    borderColor: Colors.white_clr,
    backgroundColor: Colors.white_clr,
 
    borderRadius: 6,
    borderWidth: 1,
    paddingBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1 / 2,
    height: undefined,
    marginLeft: 10,
    marginRight: 10,
    marginTop: 10,
    marginBottom: 10,
    width:165
  },
  categoryImgView: {
    // height: 47,
    // justifyContent: 'center',
    // alignItems: 'center',
    // marginTop: 15.2,
    // marginLeft: 29.3,
    // marginRight: 29.3,

    width: '100%',
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    marginHorizontal: 2
  },
  categoryImg: {
    // width: 72.4,
    // height: 60.9,
    // alignSelf: 'center',

    width: '100%',
    height: '100%'
  },
  categoryTxt: {
    // fontSize: 11,
    fontSize: 13,
    color: Colors.onboardingtxt_clr,
    textAlign: 'center',
    fontFamily: Fonts.regular,
    marginTop: 10.7,
    lineHeight: 22,
    fontWeight:"bold"
  }
});

const Categories = (props) => {
  const { CATEGORYDATA } = useSelector((state) => state);
  const dispatch = useDispatch();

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
            <Image source={{ uri: item.image }} style={styles.categoryImg} resizeMode={'contain'} />
          ) : (
            <Image
              source={require('../../assets/images/no_img.jpg')}
              style={styles.categoryImg}
              resizeMode={'contain'}
            />
          )}
        </View>
        <Text style={styles.categoryTxt}>{item.name}</Text>
      </TouchableOpacity>
    </ShadowView>
  );

  return (
    <View style={{ flex: 1 }}>
      <Header
        type="drawerHeader"
        onPress={() => openDrawer()}
        headerTxt={Messages.categories}
      />

      {CATEGORYDATA.length > 0 ? (
        <View style={styles.bg}>
          <Text style={styles.mainTxt}>{Messages.shop_by_category}</Text>

          <FlatList
            data={CATEGORYDATA}
            renderItem={renderItem}
            numColumns={2}
            keyExtractor={(item) => item._id}
            showsVerticalScrollIndicator={false}
          />
        </View>
      ) : (
        <EmptyView text="No Categories found" />
      )}
    </View>
  );
};

export default Categories;

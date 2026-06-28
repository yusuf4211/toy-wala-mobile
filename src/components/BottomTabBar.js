/* eslint-disable no-use-before-define */
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ShadowView from 'react-native-simple-shadow-view';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';
import { bannerData } from '../actions/BannerActions';
import { cartQtyData, loadCartData } from '../actions/CartActions';

const styles = StyleSheet.create({
  shadowView: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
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
    shadowRadius: 12,
  },
  background: {
    flex: 1,
    flexDirection: 'row',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderColor: 'transparent',
    borderWidth: 1,
    backgroundColor: Colors.white_clr,
    paddingHorizontal: 5,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabStyle: {
    flex: 1,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    borderRadius: 16,
    borderColor: 'transparent',
    borderWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  tabViewStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    resizeMode: 'contain',
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtStyle: {
    fontSize: 11,
    fontFamily: Fonts.medium,
    marginTop: 5,
  },
  totalQty: {
    backgroundColor: Colors.app_clr,
    width: 14,
    height: 14,
    borderRadius: 7,
    position: 'absolute',
    bottom: +32,
    left: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyTxt: {
    color: Colors.white_clr,
    fontSize: 10,
    fontFamily: Fonts.medium,
  },
});

const BottomTabBar = (props) => {
  const [textcolor1, setTextColor1] = useState(Colors.app_clr);
  const [textcolor2, setTextColor2] = useState(Colors.searchborder_clr);
  const [textcolor3, setTextColor3] = useState(Colors.searchborder_clr);
  const [textcolor4, setTextColor4] = useState(Colors.searchborder_clr);
  const [imgcolor1, setImgColor1] = useState(Colors.app_clr);
  const [imgcolor2, setImgColor2] = useState(Colors.searchborder_clr);
  const [imgcolor3, setImgColor3] = useState(Colors.searchborder_clr);
  const [imgcolor4, setImgColor4] = useState(Colors.searchborder_clr);
  const dispatch = useDispatch();
  const TABDATA = useSelector((state) => state.TABDATA);
  const CARTQTYDATA = useSelector((state) => state.CARTQTYDATA);

  async function initialData() {
    const accessToken = await AsyncStorage.getItem('token');

    if (accessToken !== '' && accessToken !== null) {
      dispatch(loadCartData(''));
    } else {
      dispatch(cartQtyData(0));
    }
  }

  useEffect(() => {
    initialData();
  }, []);

  useEffect(() => {
    if (TABDATA !== null) {
      if (TABDATA === 1) {
        onClickListener('1');
      } else if (TABDATA === 2) {
        onClickListener('2');
      } else if (TABDATA === 3) {
        onClickListener('3');
      } else if (TABDATA === 4) {
        onClickListener('4');
      } else if (TABDATA === 5) {
        onClickListener('5');
      }
    }
  }, [TABDATA]);

  /**
   * TODO: this function is used to change the color, text and bg color of each tab based on tab value
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param [tabValue] {String}
   */
  const onClickListener = (tabValue) => {
    if (tabValue === '1') {
      setTextColor1(Colors.app_clr);
      setTextColor2(Colors.searchborder_clr);
      setTextColor3(Colors.searchborder_clr);
      setTextColor4(Colors.searchborder_clr);
      setImgColor1(Colors.app_clr);
      setImgColor2(Colors.searchborder_clr);
      setImgColor3(Colors.searchborder_clr);
      setImgColor4(Colors.searchborder_clr);
      dispatch(bannerData([]));
    } else if (tabValue === '2') {
      setTextColor1(Colors.searchborder_clr);
      setTextColor2(Colors.app_clr);
      setTextColor3(Colors.searchborder_clr);
      setTextColor4(Colors.searchborder_clr);
      setImgColor1(Colors.searchborder_clr);
      setImgColor2(Colors.app_clr);
      setImgColor3(Colors.searchborder_clr);
      setImgColor4(Colors.searchborder_clr);
    } else if (tabValue === '3') {
      setTextColor1(Colors.searchborder_clr);
      setTextColor2(Colors.searchborder_clr);
      setTextColor3(Colors.app_clr);
      setTextColor4(Colors.searchborder_clr);
      setImgColor1(Colors.searchborder_clr);
      setImgColor2(Colors.searchborder_clr);
      setImgColor3(Colors.app_clr);
      setImgColor4(Colors.searchborder_clr);
    } else if (tabValue === '4') {
      setTextColor1(Colors.searchborder_clr);
      setTextColor2(Colors.searchborder_clr);
      setTextColor3(Colors.searchborder_clr);
      setTextColor4(Colors.app_clr);
      setImgColor1(Colors.searchborder_clr);
      setImgColor2(Colors.searchborder_clr);
      setImgColor3(Colors.searchborder_clr);
      setImgColor4(Colors.app_clr);
    }
  };

  return (
    <ShadowView style={styles.shadowView}>
      <View style={styles.background}>
        <TouchableOpacity
          style={styles.tabStyle}
          underlayColor="transparent"
          onPress={() => {
            props.changeActiveTab(1);
            onClickListener('1');
          }}>
          <View style={styles.tabViewStyle}>
            <MaterialCommunityIcons name="home" color={imgcolor1} size={20} />
            <Text style={[styles.txtStyle, { color: textcolor1 }]}>
              {Messages.home}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabStyle}
          underlayColor="transparent"
          onPress={() => {
            props.changeActiveTab(2);
            onClickListener('2');
          }}>
          <View style={styles.tabViewStyle}>
            <Feather name="search" color={imgcolor2} size={20} />
            <Text style={[styles.txtStyle, { color: textcolor2 }]}>
              {Messages.search}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabStyle}
          underlayColor="transparent"
          onPress={() => {
            props.changeActiveTab(3);
            onClickListener('3');
          }}>
          <View style={styles.tabViewStyle}>
            <AntDesign name="appstore1" color={imgcolor3} size={20} />
            <Text style={[styles.txtStyle, { color: textcolor3 }]}>
              {Messages.category}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabStyle}
          underlayColor="transparent"
          onPress={() => {
            props.changeActiveTab(4);
            onClickListener('4');
          }}>
          <View style={styles.tabViewStyle}>
            <Ionicons name="cart" color={imgcolor4} size={20} />
            {CARTQTYDATA !== 0 && (
              <View style={styles.totalQty}>
                <Text style={styles.qtyTxt}>{CARTQTYDATA}</Text>
              </View>
            )}
            <Text style={[styles.txtStyle, { color: textcolor4 }]}>
              {Messages.cart}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </ShadowView>
  );
};

export default BottomTabBar;

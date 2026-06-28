/* eslint-disable react/destructuring-assignment */
/* eslint-disable global-require */
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
  bannerImgView: {
    backgroundColor: Colors.categorybg_clr,
    alignSelf: 'baseline',
    padding: 20,
    flexDirection: 'row',
  },
  bannerImgTxt: {
    fontSize: 20,
    fontFamily: Fonts.extraBold,
    color: Colors.wishlisttxt_clr,
    textAlign: 'left',
    letterSpacing: 0.4,
    lineHeight: 25.6,
  },
  exploreView: {
    backgroundColor: Colors.app_clr,
    borderRadius: 6,
    paddingHorizontal: 18.6,
    height: 40,
    marginTop: 10.7,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 30,
  },
  exploreTxt: {
    color: Colors.white_clr,
    fontSize: 10,
    fontFamily: Fonts.bold,
    textAlign: 'center',
    letterSpacing: 0.4,
  },
  bannerImg: {
    width: '100%',
    height: 150,
    alignSelf: 'center',
  },
});

const ExploreBanner = (props) => (
  <View style={styles.bannerImgView}>
    <View style={{ flexDirection: 'column', flex: 0.6 }}>
      <Text style={styles.bannerImgTxt}>{props.text}</Text>
      <View style={styles.exploreView}>
        <Text style={styles.exploreTxt}>{Messages.explore_all_products}</Text>
      </View>
    </View>
    <View style={{ flex: 0.4 }}>
      <Image
        source={props.image}
        style={styles.bannerImg}
        resizeMode="stretch"
      />
    </View>
  </View>
);

export default ExploreBanner;

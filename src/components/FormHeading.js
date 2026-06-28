/* eslint-disable react/destructuring-assignment */
import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';

const styles = StyleSheet.create({
  heading: {
    marginTop: 22.3,
    fontSize: 14,
    color: Colors.onboardingtxt_clr,
    letterSpacing: 0.56,
    fontFamily: Fonts.bold,
  },
});

const FormHeading = (props) => (
  <View>
    <StatusBar
      backgroundColor={Colors.app_clr}
      barStyle="light-content"
      translucent={false}
    />

    <Text style={styles.heading}>{props.heading}</Text>
  </View>
);

export default FormHeading;

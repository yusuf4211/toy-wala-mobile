/* eslint-disable react/destructuring-assignment */
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';

const styles = StyleSheet.create({
  errorTxt: {
    fontSize: 12,
    fontFamily: Fonts.regular,
    letterSpacing: 0.56,
    textAlign: 'left',
    color: Colors.minus_clr,
  },
});

const ErrorText = (props) => {
  const a = 1;
  return <Text style={styles.errorTxt}>{props.text}</Text>;
};

export default ErrorText;

/* eslint-disable react/destructuring-assignment */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.bg_clr,
  },
  image: {},
  text: {
    color: Colors.heading_clr,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
});

const EmptyView = (props) => (
  <View style={styles.background}>
    <Text style={styles.text}>{props.text}</Text>
  </View>
);

export default EmptyView;

/* eslint-disable react/destructuring-assignment */
import React from 'react';
import { StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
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
  textinputView: {
    backgroundColor: Colors.txtinputbg_clr,
    marginTop: 10.9,
    borderRadius: 6,
    borderColor: 'transparent',
    borderWidth: 1,
    justifyContent: 'center',
    paddingLeft: 18.5,
  },
  inputText: {
    fontSize: 14,
    fontFamily: Fonts.bold,
    letterSpacing: 0.56,
    textAlign: 'left',
  },
});

const Form = (props) => (
  <View>
    <StatusBar
      backgroundColor={Colors.app_clr}
      barStyle="light-content"
      translucent={false}
    />

    <Text style={styles.heading}>{props.heading}</Text>

    <View style={[styles.textinputView, { height: props.height }]}>
      <TextInput
        placeholder={props.hint}
        placeholderTextColor={Colors.txtinputhint_clr}
        style={styles.inputText}
      />
    </View>
  </View>
);

export default Form;

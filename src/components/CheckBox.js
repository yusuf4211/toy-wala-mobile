/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { StyleSheet, TouchableOpacity, Text } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Colors from '../constants/Colors';

const styles = StyleSheet.create({
  checkBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

const CheckBox = ({
  selected,
  onPress,
  style,
  textStyle,
  size = 22,
  color = Colors.checkbox_clr,
  text = '',
  ...props
}) => (
  <TouchableOpacity
    style={[styles.checkBox, style]}
    onPress={onPress}
    {...props}>
    <MaterialIcons
      size={size}
      color={selected ? Colors.app_clr : Colors.checkbox_clr}
      name={selected ? 'check-box' : 'check-box-outline-blank'}
    />
    <Text style={textStyle}>{text}</Text>
  </TouchableOpacity>
);

export default CheckBox;

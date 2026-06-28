/* eslint-disable react/jsx-props-no-spreading */
import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  root: {
    width: 8,
    height: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#4499ff',
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 8,
  },
});

const Notch = (props) => <View style={styles.root} {...props} />;

export default memo(Notch);

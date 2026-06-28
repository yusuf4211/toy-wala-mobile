import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import Colors from '../../constants/Colors';

const THUMB_RADIUS = 10;

const styles = StyleSheet.create({
  root: {
    width: THUMB_RADIUS * 2,
    height: THUMB_RADIUS * 2,
    borderRadius: THUMB_RADIUS,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: Colors.app_clr,
  },
});

const Thumb = () => <View style={styles.root} />;

export default memo(Thumb);

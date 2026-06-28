import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Colors from '../../constants/Colors';

const styles = StyleSheet.create({
  root: {
    height: 4,
    backgroundColor: Colors.app_clr,
    borderRadius: 2,
  },
});

const RailSelected = () => <View style={styles.root} />;

export default memo(RailSelected);

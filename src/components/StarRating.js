/* eslint-disable no-nested-ternary */
/* eslint-disable no-const-assign */
/* eslint-disable no-plusplus */
import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../constants/Colors';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
});

const StarRating = (props) => {
  const { rating, size } = props;
  const stars = [];

  for (let i = 0; i < 5; i++) {
    // set the path to filled stars
    let path = 'star';
    // If ratings is lower, set the path to unfilled stars
    // if (i > rating) {
    //     path = "star-o";
    // }

    if (i < rating && i + 1 > rating) {
      path = 'star-half-o'; // set the path to half filled stars
    } else if (i < rating) {
      path = 'star'; // set the path to full filled stars
    } else {
      path = 'star-o'; // set the path to unfilled stars
    }

    stars.push(
      <View key={i} style={{ marginLeft: 5 }}>
        {path === 'star' ? (
          <FontAwesome size={size} color={Colors.yellow_clr} name={path} />
        ) : path === 'star-o' ? (
          <FontAwesome size={size} color={Colors.yellow_clr} name="star-o" />
        ) : (
          <FontAwesome size={size} color={Colors.yellow_clr} name={path} />
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      {stars}
    </View>
  );
};

export default StarRating;

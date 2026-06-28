/* eslint-disable no-plusplus */
/* eslint-disable react/no-array-index-key */
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';

const styles = StyleSheet.create({
  ratingTxt: {
    color: Colors.heading_clr,
    fontSize: 13,
    fontFamily: Fonts.semiBold,
    marginRight: 3.2,
  },
  bg: {
    width: '100%',
    backgroundColor: Colors.txtinputbg_clr,
    borderRadius: 22,
    height: 10,
    borderColor: 'transparent',
    borderWidth: 1,
  },
  ratingView: {
    width: '40%',
    backgroundColor: Colors.ratingtxt_clr,
    borderRadius: 22,
    height: 10,
    borderColor: 'transparent',
    borderWidth: 1,
  },
  horizontalView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  totalRatingTxt: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 24.9,
    color: Colors.onboardingtxt_clr,
    marginLeft: 11.7,
    textAlign: 'left',
    flex: 0.3,
  },
});

const RatingChart = (props) => {
  const [ratingArray, setRatingArray] = useState([]);
  const ratingCount = [];
  let count1 = 0;
  let count2 = 0;
  let count3 = 0;
  let count4 = 0;
  let count5 = 0;
  let value1 = 0;
  let value2 = 0;
  let value3 = 0;
  let value4 = 0;
  let value5 = 0;

  useEffect(() => {
    for (let index = 0; index < props.ratingdata.length; index++) {
      if (props.ratingdata[index].rating === 1) {
        count1 += 1;
        value1 += props.ratingdata[index].rating;
      }
      if (props.ratingdata[index].rating === 2) {
        count2 += 1;
        value2 += props.ratingdata[index].rating;
      }
      if (props.ratingdata[index].rating === 3) {
        count3 += 1;
        value3 += props.ratingdata[index].rating;
      }
      if (props.ratingdata[index].rating === 4) {
        count4 += 1;
        value4 += props.ratingdata[index].rating;
      }
      if (props.ratingdata[index].rating === 5) {
        count5 += 1;
        value5 += props.ratingdata[index].rating;
      }
    }
    ratingCount.push(
      {
        type: 5,
        count: count5,
        value: value5,
      },
      {
        type: 4,
        count: count4,
        value: value4,
      },
      {
        type: 3,
        count: count3,
        value: value3,
      },
      {
        type: 2,
        count: count2,
        value: value2,
      },
      {
        type: 1,
        count: count1,
        value: value1,
      }
    );
    // console.log(`api rating array : ${JSON.stringify(props.ratingdata)}`);
    // console.log(`rating array : ${JSON.stringify(ratingCount)}`);
    setRatingArray(ratingCount);
  }, [props.ratingdata]);

  return (
    <>
      {ratingArray.length > 0 &&
        ratingArray.map((item, index) => (
          <View key={index} style={styles.horizontalView}>
            <Text style={styles.ratingTxt}>{item.type}</Text>

            <Fontisto
              name="star"
              color={Colors.heading_clr}
              size={9}
              style={{ marginRight: 7.6 }}
            />

            <View style={{ flex: 0.8 }}>
              <View style={styles.bg}>
                {props.ratingVal === 0 ? (
                  <View
                    style={[
                      styles.ratingView,
                      {
                        width: `0%`,
                      },
                    ]}
                  />
                ) : (
                  <View
                    style={[
                      styles.ratingView,
                      {
                        width: `${(
                          (item.count / props.ratingVal) *
                          100
                        ).toFixed(2)}%`,
                      },
                    ]}
                  />
                )}
              </View>
            </View>

            <Text style={styles.totalRatingTxt}>{item.count}</Text>
          </View>
        ))}
    </>
  );
};

export default RatingChart;

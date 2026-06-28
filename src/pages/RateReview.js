/* eslint-disable no-underscore-dangle */
/* eslint-disable no-shadow */
import { useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Moment from 'moment';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { loadRateReviewData } from '../actions/RateReviewActions';
import Header from '../components/Header';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import loaderData from '../actions/LoaderActions';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
  },
  bg: {
    backgroundColor: Colors.bg_clr,
    paddingTop: 20,
    paddingBottom: 5,
    paddingHorizontal: 12,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
  },
  heading: {
    fontFamily: Fonts.bold,
    fontSize: 14,
    letterSpacing: 0.56,
    color: Colors.wishlisttxt_clr,
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.line_clr,
    marginVertical: 15,
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  discountView: {
    width: 40,
    backgroundColor: Colors.ratingview_clr,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    flexDirection: 'row',
  },
  discountTxt: {
    color: Colors.ratingtxt_clr,
    fontSize: 10,
    textAlign: 'center',
    fontFamily: Fonts.semiBold,
    marginLeft: 5,
  },
  nameTxt: {
    color: Colors.heading_clr,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  dateTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 12,
    fontFamily: Fonts.medium,
  },
  reviewTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 14,
    fontFamily: Fonts.medium,
    marginTop: 15,
  },
});

const RateReview = (props) => {
  const route = useRoute();
  const { slug } = route.params;
  const [count, setCount] = useState(0);
  const [
    onEndReachedCalledDuringMomentum,
    setonEndReachedCalledDuringMomentum,
  ] = useState(true);
  const onMomentumScrollBegin = () => setonEndReachedCalledDuringMomentum(true);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { RATEREVIEWDATA } = useSelector((props) => props);

  useEffect(() => {
    dispatch(loaderData(true));
    dispatch(loadRateReviewData(slug, count));
  }, []);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const renderItem = ({ item }) => (
    <View key={item._id} style={{ flex: 1, paddingHorizontal: 20 }}>
      <View>
        <View style={styles.horizontalView}>
          <View style={{ flexDirection: 'row' }}>
            <View style={styles.discountView}>
              <AntDesign size={10} color={Colors.ratingtxt_clr} name="star" />

              <Text style={styles.discountTxt}>{item.rating}</Text>
            </View>

            <Text style={styles.nameTxt}>{item.username}</Text>
          </View>

          <Text style={styles.dateTxt}>
            {Moment(item.reviewedOn).format('DD MMM YYYY')}
          </Text>
        </View>

        <Text style={styles.reviewTxt}>{item.review}</Text>
      </View>

      <View style={styles.horizontalLine} />
    </View>
  );

  const loadMoreData = () => {
    if (!onEndReachedCalledDuringMomentum) {
      setonEndReachedCalledDuringMomentum(true);
    } else {
      setLoading(true);

      const countVal = count + 10;
      // const totCountVal = Number(totCount - (totCount % 10));
      // console.log(`count val :${countVal}`);
      setCount(countVal);
      dispatch(loadRateReviewData(slug, countVal));
      // if (countVal <= totCountVal) {
      //   setCount(countVal);
      //   dispatch(loadSearchData(searchTxt, countVal));
      // }
    }
  };

  const renderFooter = () =>
    loading || onEndReachedCalledDuringMomentum ? (
      <View>
        <ActivityIndicator size="large" color={Colors.app_clr} />
      </View>
    ) : null;

  return (
    <View style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      <Header
        type="backHeader"
        onPress={() => onBackPress()}
        headerTxt="RATINGS & REVIEWS"
      />

      <View style={styles.bg}>
        <Text style={styles.heading}>Ratings & Reviews</Text>

        <View style={styles.horizontalLine} />
      </View>

      {RATEREVIEWDATA.length > 0 && (
        <FlatList
          data={RATEREVIEWDATA}
          renderItem={renderItem}
          // renderItem={({ item }) => <ProductRenderItem item={item} />}
          // renderItem={({ item }) => <RenderItem item={item} />}
          keyExtractor={(s) => Math.random().toString(12).substring(0)}
          showsVerticalScrollIndicator={false}
          bounces={false}
          onEndReached={RATEREVIEWDATA.length % 10 === 0 ? loadMoreData : ''}
          onEndReachedThreshold={0.01} // if 90% scrolled, calls the function
          ListFooterComponent={
            RATEREVIEWDATA.length % 10 === 0 ? renderFooter : ''
          }
          onMomentumScrollBegin={() => onMomentumScrollBegin()}
        />
      )}
    </View>
  );
};

export default RateReview;

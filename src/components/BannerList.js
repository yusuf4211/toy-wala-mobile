/* eslint-disable no-underscore-dangle */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-shadow */
/* eslint-disable consistent-return */
/* eslint-disable no-plusplus */
/* eslint-disable react/jsx-key */
/* eslint-disable react/destructuring-assignment */
import React, { memo, useCallback, useRef, useState } from 'react';
import {
  Image,
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity
} from 'react-native';
import { useDispatch } from 'react-redux';
import tabData from '../actions/BottomTabBarActions';
import { loadSubcategoryData } from '../actions/CategoryActions';
import { loadProductDetailsData } from '../actions/ProductActions';
import Colors from '../constants/Colors';
import { FULL_WIDTH } from '../constants/Constants';

const styles = StyleSheet.create({
  slide: {
    height: 200,
    marginRight: 5,
    // width: FULL_WIDTH - 20
    width: FULL_WIDTH - 20
    // justifyContent: 'center',
    // alignItems: 'center',
    ,
 
  },
  slideImage: {
    marginRight: 5,
    width: FULL_WIDTH - 20,
    height: 200
  },
  pagination: {
    position: 'absolute',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop: 5
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 2
  },
  paginationDotActive: {
    opacity: 0.9,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.app_clr,
    marginRight: 5,
    marginLeft: 5
  },
  paginationDotInactive: {
    backgroundColor: Colors.searchborder_clr,
    opacity: 0.4,
    marginLeft: 5,
    marginRight: 5,
    width: 6,
    height: 6,
    borderRadius: 3
  },
  carousel: {
    flexDirection: 'row',
    height: 200,
    width: FULL_WIDTH - 20,
 
    
    
  },
  dotView: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  }
});

const BannerList = (props) => {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(index);
  indexRef.current = index;
  const dispatch = useDispatch();

  const onScroll = useCallback((event) => {
    console.log("event",event)
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    console.log("event.nativeEvent",event.nativeEvent)
    console.log("event.nativeEvent.layoutMeasurement",event.nativeEvent.layoutMeasurement)
    console.log("event.nativeEvent.layoutMeasurement.width",event.nativeEvent.layoutMeasurement.width-10)
    console.log("",)
    const index = event.nativeEvent.contentOffset.x / slideSize;
    console.log("index",index)
    const roundIndex = Math.round(index);
    console.log("roundIndex",roundIndex)
    const distance = Math.abs(roundIndex - index);
    console.log("distance",distance)

    // Prevent one pixel triggering setIndex in the middle
    // of the transition. With this we have to scroll a bit
    // more to trigger the index change.
    const isNoMansLand = distance > 0.4;

    if (roundIndex !== indexRef.current && !isNoMansLand) {
      setIndex(roundIndex);
    }
  }, []);

  const redirectBanner = (item) => {
    const slug = item.link.split('/').pop().split('?')[0];

    if (item.link.includes('product-details')) {
      dispatch(loadProductDetailsData(slug));
      props.props.navigation.navigate('ProductDetailsScreen', {
        slug
      });
    } else if (item.link.includes('shop') && slug !== 'shopall') {
      props.props.navigation.navigate('CategoryListingScreen', {
        catSlug: slug
      });
      dispatch(loadSubcategoryData(slug));
    } else {
      dispatch(tabData(3));
    }
  };

  const Slide = memo(({ data }) => (
    <TouchableOpacity onPress={() => redirectBanner(data)}>
      <View style={styles.slide}>
        <Image
          source={{
            uri: data.image
          }}
          style={styles.slideImage}
          resizeMode="stretch"
        />
      </View>
    </TouchableOpacity>
  ));

  function Pagination({ index }) {
    return (
      <View style={styles.pagination} pointerEvents="none">
        {props.imageslist.map((_, i) => (
          <View
            key={Math.random().toString(12).substring(0)}
            style={[
              styles.paginationDot,
              index === i
                ? styles.paginationDotActive
                : styles.paginationDotInactive
            ]}
          />
        ))}
      </View>
    );
  }

  const flatListOptimizationProps = {
    initialNumToRender: 0,
    maxToRenderPerBatch: 1,
    removeClippedSubviews: true,
    scrollEventThrottle: 16,
    windowSize: 2,
    keyExtractor: useCallback((s) => Math.random().toString(12).substring(0)),
    getItemLayout: useCallback(
      (_, index) => ({
        index,
        length: FULL_WIDTH,
        offset: index * FULL_WIDTH
      }),
      []
    )
  };

  const renderItem = useCallback(({ item }) => <Slide data={item} />, []);

  return (
    <View style={{ flexDirection: 'column' }}>
      <FlatList
        data={props.imageslist}
        style={styles.carousel}
        renderItem={renderItem}
        pagingEnabled
        horizontal
        showsHorizontalScrollIndicator={false}
        bounces={false}
    onScroll={onScroll}
        {...flatListOptimizationProps}
      />

      <View style={styles.dotView}>
        <Pagination index={index} />
      </View>
    </View>
  );
};

export default BannerList;

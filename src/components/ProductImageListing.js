/* eslint-disable no-underscore-dangle */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-shadow */
/* eslint-disable consistent-return */
/* eslint-disable no-plusplus */
/* eslint-disable react/jsx-key */
/* eslint-disable react/destructuring-assignment */
import React, { memo, useCallback, useRef, useState } from 'react';
import { Image, StyleSheet, View, Dimensions, FlatList } from 'react-native';
import Colors from '../constants/Colors';

const { width: windowWidth, height: windowHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  slide: {
    height: 280,
    width: windowWidth,
    justifyContent: 'center',
    alignItems: 'center'
  },   
  slideImage: {
    width: 350,
    height: '100%'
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
    height: 205,
    width: windowWidth
  },
  dotView: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  }
});

const ProductImageListing = (props) => {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(index);
  indexRef.current = index;

  console.log("props ---->",props)

  const onScroll = useCallback((event) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    const distance = Math.abs(roundIndex - index);

    // Prevent one pixel triggering setIndex in the middle
    // of the transition. With this we have to scroll a bit
    // more to trigger the index change.
    const isNoMansLand = distance > 0.4;

    if (roundIndex !== indexRef.current && !isNoMansLand) {
      setIndex(roundIndex);
    }
  }, []);

  const Slide = memo(({ data }) => (
    <View style={styles.slide}>
      <Image
        source={{ uri: data.url }}
        style={styles.slideImage}
        resizeMode="contain"
      />
    </View>
  ));

  function Pagination({ index }) {
    return (
      <View style={styles.pagination} pointerEvents="none">
        {props.imageslist.map((_, i) => (
          <View
            key={_._id}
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
    keyExtractor: useCallback((s) => String(s._id), []),
    getItemLayout: useCallback(
      (_, index) => ({
        index,
        length: windowWidth,
        offset: index * windowWidth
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

export default ProductImageListing;

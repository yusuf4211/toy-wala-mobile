/* eslint-disable no-lonely-if */
/* eslint-disable consistent-return */
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, BackHandler, ToastAndroid } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import tabData from '../actions/BottomTabBarActions';
import BottomTabBar from '../components/BottomTabBar';
import Cart from './bottomtabbarpages/Cart';
import Categories from './bottomtabbarpages/Categories';
import Home from './bottomtabbarpages/Home';
import Search from './bottomtabbarpages/Search';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    flexDirection: 'column',
  },
});

const Dashboard = ({ navigation }) => {
  let currentCount = 0;
  const dispatch = useDispatch();
  const TABDATA = useSelector((state) => state.TABDATA);

  function handleBackButtonClick() {
    // navigation.isFocused() helps to exit the app on this component rather than in whole app.
    if (navigation.isFocused()) {
      // Alert.alert(
      //   '',
      //   Messages.alert_texts.quit_app,
      //   [
      //     {
      //       text: 'Cancel',
      //       onPress: () => console.log('Cancel Pressed'),
      //       style: 'cancel',
      //     },
      //     {
      //       text: 'OK',
      //       onPress: () => {
      //         BackHandler.exitApp();
      //       },
      //     },
      //   ],
      //   { cancelable: false }
      // );
      if (TABDATA === 2 || TABDATA === 3 || TABDATA === 4 || TABDATA === 5) {
        dispatch(tabData(1));
      } else {
        if (currentCount < 1) {
          currentCount += 1;
          ToastAndroid.show('Press again to exit', ToastAndroid.SHORT);
        } else {
          // exit the app here using BackHandler.exitApp();
          BackHandler.exitApp();
        }
        setTimeout(() => {
          currentCount = 0;
        }, 2000);
      }
      return true;
    }
  }

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener(
        'hardwareBackPress',
        handleBackButtonClick
      );
    };
  }, []);

  /**
   * TODO: this function is used to change the bottom tabs based on screen value
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param [screenVal] {integer}
   */
  const changeActiveTab = (screenVal) => {
    dispatch(tabData(screenVal));
  };

  /**
   * TODO: this function is used to change the screen based on screen value
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const changeScreen = () => {
    switch (TABDATA) {
      case 1:
        return (
          <Home
            navigation={navigation}
            changeActiveTab={(screenVal) => changeActiveTab(screenVal)}
          />
        );
      case 2:
        return <Search navigation={navigation} />;
      case 3:
        return <Categories navigation={navigation} />;
      case 4:
        return (
          <Cart
            navigation={navigation}
            changeActiveTab={(screenVal) => changeActiveTab(screenVal)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.background}>
      <View style={{ flex: 10 }}>{changeScreen()}</View>
      <View style={{ flex: 0.9 }}>
        <BottomTabBar
          changeActiveTab={(screenVal) => changeActiveTab(screenVal)}
        />
      </View>
    </View>
  );
};

export default Dashboard;

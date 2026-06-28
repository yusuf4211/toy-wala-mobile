/* eslint-disable global-require */
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, Text, View, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccessData } from '../actions/LoginActions';
import Loader from '../components/Loader';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 239.8,
    height: 63.3,
  },
});

const Splash = (props) => {
  const dispatch = useDispatch();
  const { LOADERDATA } = useSelector((state) => state);

  async function navigate() {
    const loginStatus = await AsyncStorage.getItem('loginStatus');

    setTimeout(() => {
      if (loginStatus === 'true') {
        dispatch(loginSuccessData(true));
        props.navigation.navigate('DrawerNavigatorScreen');
      } else {
        dispatch(loginSuccessData(false));
        props.navigation.navigate('OnboardingScreen');
      }
    }, 2000);
  }

  useEffect(() => {
    AsyncStorage.setItem('productIdArray', JSON.stringify([]));
    navigate();
  }, []);

  return (
    <View style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      <Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {LOADERDATA ? <Loader isLoading={LOADERDATA} /> : null}
    </View>
  );
};

export default Splash;

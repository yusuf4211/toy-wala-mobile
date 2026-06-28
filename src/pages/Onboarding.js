/* eslint-disable consistent-return */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable global-require */
import React, { useEffect, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Dimensions,
  Animated,
  TouchableOpacity,
  BackHandler,
  Alert,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useDispatch, useSelector } from 'react-redux';
import code401Data from '../actions/ErrorCodeActions';
import { loadSkipData } from '../actions/LogoutActions';
import Loader from '../components/Loader';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';
import Welcome from './Welcome';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
    alignItems: 'center',
  },
  logoView: {
    width: 181.4,
    height: 50,
    marginTop: 50.9,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageView: {
    // marginLeft: 65.7,
    // marginRight: 64.7,
    width: 244.6,
    height: 218.4,
    marginTop: 76.4,
    marginBottom: 76.4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  onlinestoreTxt: {
    fontSize: 26,
    fontFamily: Fonts.bold,
    color: Colors.yellow_clr,
  },
  additemtxt: {
    fontSize: 14,
    fontFamily: Fonts.medium,
    color: Colors.onboardingtxt_clr,
    marginTop: 10.9,
  },
  btnView: {
    backgroundColor: Colors.app_clr,
    marginLeft: 27.8,
    marginRight: 26.8,
    marginTop: 52.2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    borderColor: 'transparent',
    borderWidth: 1,
    height: 45.2,
    width: 320.4,
    marginBottom: 45.5,
  },
  btnTxt: {
    color: Colors.white_clr,
    fontSize: 14,
    letterSpacing: 0.04,
    fontFamily: Fonts.bold,
  },
  cover: {
    backgroundColor: 'rgba(0,0,0,.5)',
  },
  sheet: {
    position: 'absolute',
    top: Dimensions.get('window').height,
    left: 0,
    right: 0,
    height: '100%',
    justifyContent: 'flex-end',
  },
  popup: {
    backgroundColor: Colors.white_clr,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    maxHeight: '65%',
    flex: 1,
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  skipTxt: {
    fontSize: 14,
    fontFamily: Fonts.semiBold,
    letterSpacing: 0.56,
    color: Colors.onboardingtxt_clr,
    textAlign: 'center',
  },
});

const Onboarding = (props) => {
  const [animation] = useState(new Animated.Value(0));
  const fullHeight = Dimensions.get('window').height;
  const dispatch = useDispatch();
  const { LOADERDATA, CODE401DATA } = useSelector((state) => state);

  useEffect(() => {
    if (CODE401DATA === 401) {
      setTimeout(() => {
        Alert.alert(
          Messages.alert_texts.session_expire,
          Messages.alert_texts.session_expire1,
          [
            {
              text: 'OK',
              onPress: () => {
                console.log('OK pressed');
              },
            },
          ],
          { cancelable: false }
        );
      }, 500);
    } else if (CODE401DATA === 1) {
      setTimeout(() => {
        Alert.alert(
          '',
          Messages.alert_texts.skip,
          [
            {
              text: 'OK',
              onPress: () => {
                console.log('OK pressed');
              },
            },
          ],
          { cancelable: false }
        );
      }, 500);
    }
  }, [CODE401DATA]);

  function handleBackButtonClick() {
    // navigation.isFocused() helps to exit the app on this component rather than in whole app.
    if (props.navigation.isFocused()) {
      Alert.alert(
        '',
        Messages.alert_texts.quit_app,
        [
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: () => BackHandler.exitApp(),
          },
        ],
        { cancelable: false }
      );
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

  const backdrop = {
    transform: [
      {
        translateY: animation.interpolate({
          inputRange: [0, 0.01],
          outputRange: [fullHeight, 0],
          extrapolate: 'clamp',
        }),
      },
    ],
    opacity: animation.interpolate({
      inputRange: [0.01, 0.5],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    }),
  };

  const slideUp = {
    transform: [
      {
        translateY: animation.interpolate({
          inputRange: [0.01, 1],
          outputRange: [0, -1 * fullHeight],
          extrapolate: 'clamp',
        }),
      },
    ],
  };

  const handleOpen = () => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const handleClose = () => {
    Animated.timing(animation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}>
        <View style={styles.logoView}>
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.imageView}>
          <Image
            source={require('../assets/images/onboardingimg.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
      </ScrollView>
      <Text style={styles.onlinestoreTxt}>
        {Messages.your}{' '}
        <Text style={[styles.onlinestoreTxt, { color: Colors.app_clr }]}>
          {Messages.online}{' '}
        </Text>
        {Messages.store}
      </Text>
      <Text style={styles.additemtxt}>{Messages.quickly_add_item}</Text>
      <TouchableOpacity
        onPress={() => {
          handleOpen();
          dispatch(code401Data(0));
        }}>
        <View style={styles.btnView}>
          <Text style={styles.btnTxt}>Let's Go</Text>
        </View>
      </TouchableOpacity>
      <Animated.View style={[StyleSheet.absoluteFill, styles.cover, backdrop]}>
        <View style={[styles.sheet]}>
          <Animated.View style={[styles.popup, slideUp]}>
            <View style={{ flex: 1, padding: 20 }}>
              <View style={styles.horizontalView}>
                <TouchableOpacity
                  onPress={() => dispatch(loadSkipData(props.navigation))}>
                  <Text style={styles.skipTxt}>{Messages.skip}</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => handleClose()}>
                  <AntDesign
                    size={22}
                    color={Colors.onboardingtxt_clr}
                    name="close"
                  />
                </TouchableOpacity>
              </View>
              <Welcome props={props} />
            </View>
          </Animated.View>
        </View>
      </Animated.View>
      {LOADERDATA ? <Loader isLoading={LOADERDATA} /> : null}
    </View>
  );
};

export default Onboarding;

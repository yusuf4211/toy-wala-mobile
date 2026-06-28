/* eslint-disable no-underscore-dangle */
/* eslint-disable no-use-before-define */
/* eslint-disable global-require */
import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { sendLoginOtpData } from '../actions/VerifyOTPActions';
import TermsAndPolicy from '../components/TermsAndPolicy';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.white_clr,
    marginTop: 24.1,
  },
  mainTxt: {
    color: Colors.wishlisttxt_clr,
    fontSize: 18,
    fontFamily: Fonts.bold,
  },
  subTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 16,
    fontFamily: Fonts.regular,
    marginTop: 5,
  },
  signinBtnView: {
    backgroundColor: Colors.app_clr,
    marginTop: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    borderColor: 'transparent',
    borderWidth: 1,
    height: 45.2,
    width: '100%',
  },
  signinBtnTxt: {
    color: Colors.white_clr,
    fontSize: 14,
    letterSpacing: 0.56,
    fontFamily: Fonts.bold,
  },
  orView: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24.1,
    marginBottom: 16.4,
  },
  orTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 14,
    letterSpacing: 0.56,
    fontFamily: Fonts.bold,
  },
  numberBtnView: {
    backgroundColor: Colors.white_clr,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    borderColor: Colors.app_clr,
    borderWidth: 1,
    height: 45.2,
    width: '100%',
  },
  numberBtnTxt: {
    color: Colors.app_clr,
    fontSize: 14,
    letterSpacing: 0.56,
    fontFamily: Fonts.bold,
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialIcons: {
    width: 35,
    height: 35,
  },
});

const Welcome = (props) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      <Text style={styles.mainTxt}>{Messages.get_products}</Text>
      <Text style={styles.subTxt}>{Messages.here_at_toyvala}</Text>

      <TouchableOpacity
        onPress={() => props.props.navigation.navigate('SignInScreen')}>
        <View style={styles.signinBtnView}>
          <Text style={styles.signinBtnTxt}>{Messages.sign_in}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.orView}>
        <Text style={styles.orTxt}>{Messages.or}</Text>
      </View>

      <TouchableOpacity
        onPress={() => {
          props.props.navigation.navigate('SignInMobileScreen');
          dispatch(sendLoginOtpData({}));
        }}>
        <View style={styles.numberBtnView}>
          <Text style={styles.numberBtnTxt}>
            {Messages.continue_with_number}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => props.props.navigation.navigate('SignUpScreen')}>
        <View style={[styles.signinBtnView, { marginTop: 20 }]}>
          <Text style={styles.signinBtnTxt}>{Messages.sign_up}</Text>
        </View>
      </TouchableOpacity>

      <TermsAndPolicy marginTop={28.9} />
    </View>
  );
};

export default Welcome;

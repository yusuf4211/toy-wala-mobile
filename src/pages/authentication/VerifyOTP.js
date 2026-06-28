/* eslint-disable no-lonely-if */
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/no-array-index-key */
/* eslint-disable global-require */
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { useDispatch, useSelector } from 'react-redux';
import { useRoute } from '@react-navigation/native';
import Header from '../../components/Header';
import TermsAndPolicy from '../../components/TermsAndPolicy';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';
import {
  loadSendLoginOtpData,
  loadVerifyOtpData,
} from '../../actions/VerifyOTPActions';
import loaderData from '../../actions/LoaderActions';
import { loadUpdateProfileNumberCodeData } from '../../actions/ProfileActions';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
  },
  bg: {
    flex: 1,
    padding: 20,
  },
  mainTxt: {
    fontSize: 20,
    color: Colors.wishlisttxt_clr,
    lineHeight: 30.5,
    fontFamily: Fonts.bold,
    marginTop: 15,
  },
  signinBtnView: {
    backgroundColor: Colors.app_clr,
    marginTop: 62.4,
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
  imageView: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 27.2,
  },
  image: {
    width: 77.1,
    height: 80,
  },
  otpTxt: {
    fontSize: 14,
    color: Colors.onboardingtxt_clr,
    lineHeight: 20.5,
    textAlign: 'center',
    marginTop: 46.9,
    fontFamily: Fonts.regular,
  },
  horizontalView: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
  },
  otpBoxesView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 45,
    marginTop: 120,
    marginBottom: 5,
    // marginHorizontal: 20,
  },
  otpBox: {
    width: 45,
    height: '100%',
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border_clr,
    textAlign: 'center',
    fontSize: 14,
    color: Colors.app_clr,
    marginHorizontal: 5,
  },
  errorTxt: {
    fontSize: 12,
    fontFamily: Fonts.regular,
    letterSpacing: 0.56,
    textAlign: 'left',
    color: Colors.minus_clr,
  },
});

const VerifyOTP = (props) => {
  const route = useRoute();
  const { number, comeFrom } = route.params;
  const [otp, setOtp] = useState(0);
  const [otpError, setOtpError] = useState('');
  const {
    VERIFYOTPDATA,
    SENDLOGINOTPDATA,
    UPDATEPROFILENUMBERCODEDATA,
  } = useSelector((state) => state);
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setOtpError('');
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (VERIFYOTPDATA !== '') {
      if (VERIFYOTPDATA.success) {
        props.navigation.navigate('DrawerNavigatorScreen');
      } else {
        if (VERIFYOTPDATA.message === 'Invalid code') {
          setOtpError(VERIFYOTPDATA.message);
        }
      }
    }
  }, [VERIFYOTPDATA]);

  useEffect(() => {
    if (UPDATEPROFILENUMBERCODEDATA !== '') {
      if (!UPDATEPROFILENUMBERCODEDATA.success) {
        if (UPDATEPROFILENUMBERCODEDATA.message === 'Invalid code') {
          setOtpError(UPDATEPROFILENUMBERCODEDATA.message);
        }
      }
    }
  }, [UPDATEPROFILENUMBERCODEDATA]);

  // useEffect(() => {
  //   if (SENDLOGINOTPDATA !== '') {
  //     if (SENDLOGINOTPDATA.success) {
  //       Alert.alert('', 'OTP sent successfully');
  //     }
  //   }
  // }, [SENDLOGINOTPDATA]);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const onSubmitClick = () => {
    if (comeFrom === 'signin') {
      dispatch(loaderData(true));
      dispatch(loadVerifyOtpData(number, otp));
    } else if (comeFrom === 'profile') {
      dispatch(loaderData(true));
      dispatch(loadUpdateProfileNumberCodeData(otp, props));
    }
  };

  return (
    <ScrollView style={styles.background} showsVerticalScrollIndicator={false}>
      <View style={styles.background}>
        <StatusBar
          backgroundColor={Colors.app_clr}
          barStyle="light-content"
          translucent={false}
        />

        <View style={styles.bg}>
          <Header
            type="nullHeader"
            onPress={() => onBackPress()}
            headerTxt={Messages.sign_up}
          />

          <Text style={styles.mainTxt}>{Messages.verify_mobile_number}</Text>

          <View style={styles.imageView}>
            <Image
              style={styles.image}
              source={require('../../assets/images/verifyotp.png')}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.otpTxt}>
            Enter the 6-digit OTP sent to your{'\n'}Mobile Number +91 {number}
          </Text>

          <OTPInputView
            style={styles.otpBoxesView}
            pinCount={6}
            autoFocusOnLoad
            codeInputFieldStyle={styles.otpBox}
            codeInputHighlightStyle={styles.underlineStyleHighLighted}
            keyboardType="number-pad"
            placeholderTextColor={Colors.black_clr}
            onCodeFilled={(code) => {
              setOtp(code);
              setOtpError('');
            }}
          />
          {otpError !== '' && <Text style={styles.errorTxt}>{otpError}</Text>}

          <View style={styles.horizontalView}>
            <Text
              style={[
                styles.signinBtnTxt,
                { color: Colors.onboardingtxt_clr },
              ]}>
              {Messages.no_otp}
            </Text>
            <TouchableOpacity
              onPress={() => {
                dispatch(loaderData(true));
                dispatch(loadSendLoginOtpData(number, props, comeFrom));
              }}>
              <Text style={[styles.signinBtnTxt, { color: Colors.app_clr }]}>
                {Messages.resend}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => onSubmitClick()}>
            <View style={styles.signinBtnView}>
              <Text style={styles.signinBtnTxt}>{Messages.verify_otp}</Text>
            </View>
          </TouchableOpacity>

          <TermsAndPolicy marginTop={16.7} />
        </View>
      </View>
    </ScrollView>
  );
};

export default VerifyOTP;

/* eslint-disable react/destructuring-assignment */
/* eslint-disable no-lonely-if */
/* eslint-disable no-shadow */
/* eslint-disable react/no-unescaped-entities */
import React, { useEffect, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useDispatch, useSelector } from 'react-redux';
import loaderData from '../../actions/LoaderActions';
import { loadSkipData } from '../../actions/LogoutActions';
import {
  loadSendLoginOtpData,
  verifyOtpData,
} from '../../actions/VerifyOTPActions';
import ErrorText from '../../components/ErrorText';
import FormHeading from '../../components/FormHeading';
import TermsAndPolicy from '../../components/TermsAndPolicy';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';
import RegexPatterns from '../../constants/RegexPatterns';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,.5)',
    justifyContent: 'flex-end',
  },
  bg: {
    padding: 28,
    backgroundColor: Colors.white_clr,
    height: '68%',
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
  },
  mainTxt: {
    fontSize: 20,
    color: Colors.wishlisttxt_clr,
    lineHeight: 30.5,
    fontFamily: Fonts.bold,
    marginTop: 15,
  },
  subTxt: {
    fontSize: 16,
    color: Colors.onboardingtxt_clr,
    lineHeight: 20,
    fontFamily: Fonts.regular,
    marginTop: 5,
  },
  signinBtnView: {
    backgroundColor: Colors.app_clr,
    marginTop: 32.4,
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
  textinputView: {
    backgroundColor: Colors.txtinputbg_clr,
    marginTop: 10.9,
    height: 42,
    borderRadius: 6,
    borderColor: 'transparent',
    borderWidth: 1,
    justifyContent: 'center',
    paddingLeft: 18.5,
  },
  inputText: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    letterSpacing: 0.56,
    textAlign: 'left',
  },
});

const SignInMobile = (props) => {
  const [number, setNumber] = useState('');
  const [numberError, setNumberError] = useState('');
  const dispatch = useDispatch();
  const { SENDLOGINOTPDATA } = useSelector((state) => state);

  useEffect(() => {
    if (SENDLOGINOTPDATA !== '') {
      if (!SENDLOGINOTPDATA.success) {
        if (SENDLOGINOTPDATA.message === 'No User Exist') {
          setNumberError(SENDLOGINOTPDATA.message);
        }
      }
    }
  }, [SENDLOGINOTPDATA]);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setNumberError('');
    });

    return unsubscribe;
  }, [props.navigation]);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const numberDetails = () => {
    dispatch(loaderData(true));
    dispatch(verifyOtpData(''));
    dispatch(loadSendLoginOtpData(number, props, 'signin'));
  };

  const onNumberClick = () => {
    if (number === '') {
      setNumberError(Messages.empty_number);
    } else if (number.length < 10) {
      setNumberError('Mobile number must contain 10 digits');
    } else {
      setNumberError('');
      numberDetails();
    }
  };

  return (
    <View style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      <View style={styles.bg}>
        <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.horizontalView}>
            <TouchableOpacity
              onPress={() => dispatch(loadSkipData(props.navigation))}>
              <Text style={styles.skipTxt}>{Messages.skip}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => onBackPress()}>
              <AntDesign
                size={22}
                color={Colors.onboardingtxt_clr}
                name="close"
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.mainTxt}>{Messages.sign_in_with_mobile_num}</Text>
          <Text style={styles.subTxt}>
            {Messages.sign_in_with_mobile_num_details}
          </Text>

          <FormHeading heading="Mobile Number" />

          <View style={styles.textinputView}>
            <TextInput
              placeholder="Enter Mobile Number"
              placeholderTextColor={Colors.txtinputhint_clr}
              style={styles.inputText}
              value={number}
              maxLength={10}
              keyboardType="number-pad"
              returnKeyType="done"
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={(number) => {
                setNumber(number.replace(RegexPatterns.NUMBER_PATTERN, ''));
                setNumberError('');
              }}
            />
          </View>
          {numberError !== '' && <ErrorText text={numberError} />}

          <TouchableOpacity onPress={() => onNumberClick()}>
            <View style={styles.signinBtnView}>
              <Text style={styles.signinBtnTxt}>{Messages.submit}</Text>
            </View>
          </TouchableOpacity>

          <TermsAndPolicy marginTop={22.7} />
        </KeyboardAwareScrollView>
      </View>
    </View>
  );
};

export default SignInMobile;

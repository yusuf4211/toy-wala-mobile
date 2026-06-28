/* eslint-disable react/destructuring-assignment */
/* eslint-disable no-lonely-if */
/* eslint-disable no-shadow */
import { useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import loaderData from '../../actions/LoaderActions';
import { loadLogoutData } from '../../actions/LogoutActions';
import { loadUpdateProfileNumberData } from '../../actions/ProfileActions';
import { loadSendLoginOtpData } from '../../actions/VerifyOTPActions';
import ErrorText from '../../components/ErrorText';
import FormHeading from '../../components/FormHeading';
import Header from '../../components/Header';
import TermsAndPolicy from '../../components/TermsAndPolicy';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';
import RegexPatterns from '../../constants/RegexPatterns';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
    padding: 28,
  },
  bg: {
    flex: 1,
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

const EnterNumber = (props) => {
  const route = useRoute();
  const { comeFrom, temporaryMobile } = route.params;
  const [number, setNumber] = useState('');
  const [numberError, setNumberError] = useState('');
  const dispatch = useDispatch();
  const {
    SENDLOGINOTPDATA,
    UPDATEPROFILENUMBERDATA,
    CODE401DATA,
  } = useSelector((state) => state);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setNumberError('');
    });

    return unsubscribe;
  }, [props.navigation]);

  useEffect(() => {
    if (SENDLOGINOTPDATA !== '') {
      if (SENDLOGINOTPDATA.success) {
        props.navigation.navigate('VerifyOTPScreen', { number, comeFrom });
      } else {
        if (SENDLOGINOTPDATA.message === 'No User Exist') {
          setNumberError(SENDLOGINOTPDATA.message);
        }
      }
    }
  }, [SENDLOGINOTPDATA]);

  useEffect(() => {
    if (UPDATEPROFILENUMBERDATA !== '') {
      if (!UPDATEPROFILENUMBERDATA.success) {
        if (UPDATEPROFILENUMBERDATA.message === 'Mobile number exists') {
          setNumberError(UPDATEPROFILENUMBERDATA.message);
        }
      }
    }
  }, [UPDATEPROFILENUMBERDATA]);

  useEffect(() => {
    if (CODE401DATA !== 0) {
      dispatch(loadLogoutData(props.navigation, 'error'));
    }
  }, [CODE401DATA]);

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
    if (comeFrom === 'signin') {
      dispatch(loadSendLoginOtpData(number, props, comeFrom));
    } else if (comeFrom === 'profile') {
      dispatch(loadUpdateProfileNumberData(number, props, comeFrom));
    }
  };

  const onNumberClick = () => {
    if (number === '') {
      setNumberError(Messages.empty_number);
    } else if (temporaryMobile !== '') {
      if (temporaryMobile !== number) {
        setNumberError('You entered incorrect mobile number.');
      }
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
        <Header
          type="nullHeader"
          onPress={() => onBackPress()}
          headerTxt={Messages.forgot_password}
        />

        <Text style={styles.mainTxt}>{Messages.enter_phone_number}</Text>
        <Text style={styles.subTxt}>{Messages.enter_phone_number_details}</Text>

        <FormHeading heading="Phone Number" />

        <View style={styles.textinputView}>
          <TextInput
            placeholder="Enter Phone Number"
            placeholderTextColor={Colors.txtinputhint_clr}
            style={styles.inputText}
            value={number}
            keyboardType="number-pad"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={10}
            onChangeText={(number) => {
              setNumber(number.replace(RegexPatterns.NUMBER_PATTERN, ''));
              setNumberError('');
            }}
          />
        </View>
        {numberError !== '' && <ErrorText text={numberError} />}
      </View>

      <TouchableOpacity onPress={() => onNumberClick()}>
        <View style={styles.signinBtnView}>
          <Text style={styles.signinBtnTxt}>{Messages.submit}</Text>
        </View>
      </TouchableOpacity>

      <TermsAndPolicy marginTop={22.7} />
    </View>
  );
};

export default EnterNumber;

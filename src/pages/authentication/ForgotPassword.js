/* eslint-disable react/destructuring-assignment */
/* eslint-disable no-shadow */
import React, { useEffect, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loadForgotPassData } from '../../actions/ForgotPassActions';
import loaderData from '../../actions/LoaderActions';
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

const ForgotPassword = (props) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const dispatch = useDispatch();
  const { FORGOTPASSDATA } = useSelector((props) => props);

  useEffect(() => {
    if (FORGOTPASSDATA !== '') {
      if (!FORGOTPASSDATA.success) {
        if (FORGOTPASSDATA.message === 'Email not found') {
          setEmailError(FORGOTPASSDATA.message);
        }
      }
    }
  }, [FORGOTPASSDATA]);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setEmailError('');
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

  const submitDetails = () => {
    dispatch(loaderData(true));
    dispatch(loadForgotPassData(email, props));
  };

  const validate = () => {
    if (!RegexPatterns.EMAIL_PATTERN.test(email)) {
      setEmailError('Invalid Email');
    } else {
      setEmailError('');
      submitDetails();
    }
  };

  const onSubmitClick = () => {
    if (email === '') {
      setEmailError(Messages.empty_email);
    } else {
      validate(email);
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

        <Text style={styles.mainTxt}>{Messages.forgot_password}</Text>
        <Text style={styles.subTxt}>{Messages.forgot_password_details}</Text>

        <FormHeading heading={Messages.email_id} />

        <View style={styles.textinputView}>
          <TextInput
            placeholder={Messages.enter_email_id}
            placeholderTextColor={Colors.txtinputhint_clr}
            style={styles.inputText}
            value={email}
            keyboardType="email-address"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={(email) => {
              setEmail(email);
              setEmailError('');
            }}
          />
        </View>
        {emailError !== '' && <ErrorText text={emailError} />}
      </View>

      <TouchableOpacity onPress={() => onSubmitClick()}>
        <View style={styles.signinBtnView}>
          <Text style={styles.signinBtnTxt}>{Messages.submit}</Text>
        </View>
      </TouchableOpacity>

      <TermsAndPolicy marginTop={22.7} />
    </View>
  );
};

export default ForgotPassword;

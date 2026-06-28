/* eslint-disable react/destructuring-assignment */
/* eslint-disable no-lonely-if */
/* eslint-disable no-useless-escape */
/* eslint-disable no-shadow */
/* eslint-disable react/no-unescaped-entities */
import md5 from 'md5';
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
import Ionicons from 'react-native-vector-icons/Ionicons';
import loaderData from '../../actions/LoaderActions';
import { loadLoginData } from '../../actions/LoginActions';
import { loadSkipData } from '../../actions/LogoutActions';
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
    padding: 20,
    backgroundColor: Colors.white_clr,
    height: '70%',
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
  forgotpassTxt: {
    color: Colors.app_clr,
    textAlign: 'right',
    fontSize: 12,
    letterSpacing: 0.48,
    marginTop: 8.2,
    fontFamily: Fonts.semiBoldItalic,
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
  signupTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 16,
    fontFamily: Fonts.semiBold,
    marginTop: 28.5,
    textAlign: 'center',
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

const SignIn = (props) => {
  // const [email, setEmail] = useState('vernika');
  // const [password, setPassword] = useState('vernika');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passError, setPassError] = useState('');
  const [show, setShow] = useState(true);
  const dispatch = useDispatch();
  const { LOGINDATA } = useSelector((state) => state);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setEmailError('');
      setPassError('');
    });

    return unsubscribe;
  }, [props.navigation]);

  useEffect(() => {
    if (LOGINDATA !== '') {
      if (LOGINDATA.success) {
        if (LOGINDATA.data.profile.mobileVerified) {
          props.navigation.navigate('DrawerNavigatorScreen');
        }
      } else {
        if (LOGINDATA.message === 'User not found') {
          setPassError('The email or password you entered is incorrect.');
        } else {
          setPassError(LOGINDATA.message);
        }
      }
    }
  }, [LOGINDATA]);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const loginDetails = () => {
    dispatch(loaderData(true));
    dispatch(loadLoginData(email, md5(password), props));
  };

  const validate = () => {
    if (!RegexPatterns.EMAIL_PATTERN.test(email)) {
      setEmailError('Invalid Email');
    } else {
      setEmailError('');
      setPassError('');
      loginDetails();
    }
  };

  const onLoginClick = () => {
    if (email === '') {
      setEmailError(Messages.empty_email_username);
    } else if (password === '') {
      setPassError(Messages.empty_password);
    } else {
      setEmailError('');
      setPassError('');
      loginDetails();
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

            <AntDesign
              size={22}
              onPress={() => onBackPress()}
              color={Colors.onboardingtxt_clr}
              name="close"
            />
          </View>

          <Text style={styles.mainTxt}>{Messages.sign_in}</Text>
          <Text style={styles.subTxt}>{Messages.sign_in_details}</Text>

          <FormHeading heading={Messages.email_username} />

          <View style={styles.textinputView}>
            <TextInput
              placeholder={Messages.enter_email_username}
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
                setPassError('');
              }}
            />
          </View>
          {emailError !== '' && <ErrorText text={emailError} />}

          <FormHeading heading={Messages.password} />

          <View style={[styles.textinputView, { flexDirection: 'row' }]}>
            <TextInput
              placeholder={Messages.enter_password}
              placeholderTextColor={Colors.txtinputhint_clr}
              style={[styles.inputText, { flex: 0.88 }]}
              value={password}
              keyboardType="default"
              secureTextEntry={show}
              returnKeyType="done"
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={(password) => {
                setPassword(password);
                setPassError('');
              }}
            />

            <Ionicons
              size={22}
              style={{ flex: 0.12, alignSelf: 'center' }}
              onPress={() => setShow(!show)}
              color={Colors.onboardingtxt_clr}
              name={show ? 'eye' : 'eye-off'}
            />
          </View>
          {passError !== '' && <ErrorText text={passError} />}

          <TouchableOpacity
            onPress={() => props.navigation.navigate('ForgotPasswordScreen')}>
            <Text style={styles.forgotpassTxt}>{Messages.forgot_password}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onLoginClick()}>
            <View style={styles.signinBtnView}>
              <Text style={styles.signinBtnTxt}>{Messages.login}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => props.navigation.navigate('SignUpScreen')}>
            <Text style={styles.signupTxt}>
              Don't have account?
              <Text style={[styles.signupTxt, { color: Colors.app_clr }]}>
                {' '}
                {Messages.sign_up}
              </Text>
            </Text>
          </TouchableOpacity>

          <TermsAndPolicy marginTop={22.7} />
        </KeyboardAwareScrollView>
      </View>
    </View>
  );
};

export default SignIn;

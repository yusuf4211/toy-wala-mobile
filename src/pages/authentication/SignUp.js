/* eslint-disable no-useless-escape */
/* eslint-disable no-lonely-if */
/* eslint-disable no-shadow */
import md5 from 'md5';
import React, { useEffect, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import loaderData from '../../actions/LoaderActions';
import { loadSignUpData } from '../../actions/SignUpActions';
import ErrorText from '../../components/ErrorText';
import FormHeading from '../../components/FormHeading';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';
import RegexPatterns from '../../constants/RegexPatterns';

const styles = StyleSheet.create({
  background: {
    flexGrow: 1,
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
  subTxt: {
    fontSize: 16,
    color: Colors.onboardingtxt_clr,
    lineHeight: 30,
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
  detailsTxt: {
    marginTop: 16.7,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: Fonts.regular,
    lineHeight: 18,
    color: Colors.onboardingtxt_clr,
  },
  heading: {
    marginTop: 22.3,
    fontSize: 14,
    color: Colors.onboardingtxt_clr,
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

const SignUp = (props) => {
  const [userName, setUserName] = useState('');
  const [fisrtName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [userNameError, setUserNameError] = useState('');
  const [firstNameError, setFirstNameError] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [numberError, setNumberError] = useState('');
  const [passError, setPassError] = useState('');
  const [confirmPassError, setConfirmPassError] = useState('');
  const [show, setShow] = useState(true);
  const [show1, setShow1] = useState(true);
  const dispatch = useDispatch();
  const { SIGNUPDATA } = useSelector((state) => state);

  useEffect(() => {
    if (SIGNUPDATA !== '') {
      if (SIGNUPDATA.success) {
        props.navigation.navigate('VerifyOTPScreen', {
          number,
          comeFrom: 'signin',
        });
      } else {
        if (SIGNUPDATA.message === 'Username taken') {
          setUserNameError(SIGNUPDATA.message);
        } else if (SIGNUPDATA.message === 'Email taken') {
          setEmailError(SIGNUPDATA.message);
        } else if (
          SIGNUPDATA.message === 'Mobile taken' ||
          SIGNUPDATA.message === 'User with mobile already exist' ||
          SIGNUPDATA.message === 'Mobile number already exist'
        ) {
          setNumberError(SIGNUPDATA.message);
        } else if (
          SIGNUPDATA.message === 'Invalid parameters provided - username'
        ) {
          setUserNameError('Username must contain at least 5 characters');
        } else if (
          SIGNUPDATA.message === 'Invalid parameters provided - firstName'
        ) {
          setFirstNameError('Firstname must not contain any digit');
        } else if (
          SIGNUPDATA.message === 'Invalid parameters provided - lastName'
        ) {
          setLastNameError('Lastname must not contain any digit');
        } else if (
          SIGNUPDATA.message === 'Invalid parameters provided - mobile'
        ) {
          setNumberError('Mobile number must contain 10 digits');
        }
      }
    }
  }, [SIGNUPDATA]);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setUserNameError('');
      setFirstNameError('');
      setLastNameError('');
      setEmailError('');
      setNumberError('');
      setPassError('');
      setConfirmPassError('');
    });

    return unsubscribe;
  }, []);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const signupDetails = () => {
    dispatch(loaderData(true));
    dispatch(
      loadSignUpData(
        userName,
        fisrtName,
        lastName,
        email,
        number,
        md5(password)
      )
    );
  };

  const validate = () => {
    if (!RegexPatterns.EMAIL_PATTERN.test(email)) {
      setEmailError('Invalid Email');
    } else {
      setUserNameError('');
      setFirstNameError('');
      setLastNameError('');
      setEmailError('');
      setNumberError('');
      setPassError('');
      setConfirmPassError('');
      signupDetails();
    }
  };

  const onSignUpClick = () => {
    // props.navigation.navigate('VerifyOTPScreen', { number });
    if (userName === '') {
      setUserNameError(Messages.empty_user_name);
    } else if (fisrtName === '') {
      setFirstNameError(Messages.empty_first_name);
    } else if (lastName === '') {
      setLastNameError(Messages.empty_last_name);
    } else if (email === '') {
      setEmailError(Messages.empty_email);
    } else if (number === '') {
      setNumberError(Messages.empty_number);
    } else if (password === '') {
      setPassError(Messages.empty_password);
    } else if (confirmPass === '') {
      setConfirmPassError(Messages.empty_conf_pass);
    } else if (userName.includes(' ')) {
      setUserNameError('Username must not contain space');
    } else if (password !== confirmPass) {
      setConfirmPassError('Password and Confirm Password do not match');
    } else if (!RegexPatterns.NAME_PATTERN.test(fisrtName)) {
      setFirstNameError('Firstname must not contain any digit');
    } else if (fisrtName.includes(' ')) {
      setFirstNameError('Firstname must not contain space');
    } else if (fisrtName.length < 3) {
      setFirstNameError('Firstname must contain at least 3 characters');
    } else if (!RegexPatterns.NAME_PATTERN.test(lastName)) {
      setLastNameError('Lastname must not contain any digit');
    } else if (lastName.includes(' ')) {
      setLastNameError('Lastname must not contain space');
    } else if (lastName.length < 3) {
      setLastNameError('Lastname must contain at least 3 characters');
    } else if (number.length < 10) {
      setNumberError('Mobile number must contain 10 digits');
    } else {
      validate();
    }
  };

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      resetScrollToCoords={{ x: 0, y: 0 }}
      contentContainerStyle={styles.background}
      scrollEnabled>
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

        <Text style={styles.mainTxt}>{Messages.sign_up}</Text>
        <Text style={styles.subTxt}>{Messages.enter_your_details}</Text>

        <FormHeading heading={Messages.user_name} />

        <View style={styles.textinputView}>
          <TextInput
            placeholder={Messages.enter_user_name}
            placeholderTextColor={Colors.txtinputhint_clr}
            style={styles.inputText}
            value={userName}
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={(userName) => {
              setUserName(userName);
              setUserNameError('');
            }}
          />
        </View>
        {userNameError !== '' && <ErrorText text={userNameError} />}

        <FormHeading heading={Messages.first_name} />

        <View style={styles.textinputView}>
          <TextInput
            placeholder={Messages.enter_first_name}
            placeholderTextColor={Colors.txtinputhint_clr}
            style={styles.inputText}
            value={fisrtName}
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={(fisrtName) => {
              setFirstName(fisrtName);
              setFirstNameError('');
            }}
          />
        </View>
        {firstNameError !== '' && <ErrorText text={firstNameError} />}

        <FormHeading heading={Messages.last_name} />

        <View style={styles.textinputView}>
          <TextInput
            placeholder={Messages.enter_last_name}
            placeholderTextColor={Colors.txtinputhint_clr}
            style={styles.inputText}
            value={lastName}
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={(lastName) => {
              setLastName(lastName);
              setLastNameError('');
            }}
          />
        </View>
        {lastNameError !== '' && <ErrorText text={lastNameError} />}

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

        <FormHeading heading={Messages.phone_number} />

        <View style={styles.textinputView}>
          <TextInput
            placeholder={Messages.enter_phone_number}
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

        <FormHeading heading={Messages.password} />

        <View style={[styles.textinputView, { flexDirection: 'row' }]}>
          <TextInput
            placeholder={Messages.create_password}
            placeholderTextColor={Colors.txtinputhint_clr}
            style={[styles.inputText, { flex: 0.88 }]}
            value={password}
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={show}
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

        <FormHeading heading={Messages.confirm_passowrd} />

        <View style={[styles.textinputView, { flexDirection: 'row' }]}>
          <TextInput
            placeholder={Messages.confirm_passowrd}
            placeholderTextColor={Colors.txtinputhint_clr}
            style={[styles.inputText, { flex: 0.88 }]}
            value={confirmPass}
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={show1}
            onChangeText={(confirmPass) => {
              setConfirmPass(confirmPass);
              setConfirmPassError('');
            }}
          />

          <Ionicons
            size={22}
            style={{ flex: 0.12, alignSelf: 'center' }}
            onPress={() => setShow1(!show1)}
            color={Colors.onboardingtxt_clr}
            name={show1 ? 'eye' : 'eye-off'}
          />
        </View>
        {confirmPassError !== '' && <ErrorText text={confirmPassError} />}

        <TouchableOpacity onPress={() => onSignUpClick()}>
          <View style={styles.signinBtnView}>
            <Text style={styles.signinBtnTxt}>{Messages.sign_up}</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.detailsTxt}>
          By Clicking on signup you were agree on our {'\n'}
          terms & conditions and privacy policies
        </Text>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default SignUp;

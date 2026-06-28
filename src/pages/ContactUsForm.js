/* eslint-disable no-shadow */
/* eslint-disable global-require */
import { useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import { loadcontactUsData } from '../actions/ContactUsActions';
import loaderData from '../actions/LoaderActions';
import ErrorText from '../components/ErrorText';
import FormHeading from '../components/FormHeading';
import Header from '../components/Header';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';
import RegexPatterns from '../constants/RegexPatterns';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bottomtabtext_clr,
  },
  bg: {
    flex: 1,
    padding: 21.1,
    backgroundColor: Colors.bottomtabtext_clr,
  },
  scrollView: { flex: 1, backgroundColor: Colors.bottomtabtext_clr },
  main_txt: {
    fontSize: 18,
    letterSpacing: 0.36,
    color: Colors.drawerfootertxt_clr,
    fontFamily: Fonts.bold,
  },
  sub_txt: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.28,
    color: Colors.onboardingtxt_clr,
    fontFamily: Fonts.regular,
  },
  imageView: {
    marginLeft: 64.5,
    marginRight: 64.5,
    height: 109,
    marginVertical: 28.7,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  horizontalLine: {
    marginHorizontal: 14,
    height: 1,
    backgroundColor: Colors.datetxt_clr,
  },
  heading: {
    fontSize: 13,
    lineHeight: 26,
    letterSpacing: 0.26,
    color: Colors.wishlisttxt_clr,
    fontFamily: Fonts.bold,
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 6.8,
  },
  textinputView: {
    backgroundColor: Colors.white_clr,
    marginTop: 10.9,
    height: 42,
    borderRadius: 6,
    borderColor: Colors.txtinputbg_clr,
    borderWidth: 1,
    justifyContent: 'center',
    paddingLeft: 18.5,
  },
  textinputView1: {
    backgroundColor: Colors.white_clr,
    marginTop: 10.9,
    height: 90,
    borderRadius: 6,
    borderColor: Colors.txtinputbg_clr,
    borderWidth: 1,
    justifyContent: 'flex-start',
    paddingHorizontal: 18.5,
  },
  inputText: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    letterSpacing: 0.56,
    textAlign: 'left',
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
});

const ContactUsForm = (props) => {
  const route = useRoute();
  const { header } = route.params;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [message, setMessage] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [numberError, setNumberError] = useState('');
  const [messageError, setMessageError] = useState('');
  const dispatch = useDispatch();
  const { CONTACTUSDATA } = useSelector((state) => state);

  useEffect(() => {
    if (CONTACTUSDATA !== '') {
      if (CONTACTUSDATA.success) {
        setNameError('');
        setEmailError('');
        setNumberError('');
        setMessageError('');
      }
    }
  }, [CONTACTUSDATA]);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setNameError('');
      setEmailError('');
      setNumberError('');
      setMessageError('');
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

  const contactUsDetails = () => {
    dispatch(loaderData(true));
    dispatch(loadcontactUsData(name, email, number, message, header, props));
  };

  const validate = () => {
    if (!RegexPatterns.EMAIL_PATTERN.test(email)) {
      setEmailError('Invalid Email');
    } else {
      setNameError('');
      setEmailError('');
      setNumberError('');
      setMessageError('');
      contactUsDetails();
    }
  };

  const onSubmitClick = () => {
    if (name === '') {
      setNameError(Messages.empty_name);
    } else if (email === '') {
      setEmailError(Messages.empty_email);
    } else if (number === '') {
      setNumberError(Messages.empty_number);
    } else if (message === '') {
      setMessageError(Messages.empty_message);
    } else if (!RegexPatterns.NAME_PATTERN.test(name)) {
      setNameError('Name must not contain any digit');
    } else if (name.includes(' ')) {
      setNameError('Name must not contain space');
    } else if (name.length < 3) {
      setNameError('Name must contain at least 3 characters');
    } else if (number.length < 10) {
      setNumberError('Mobile number must contain 10 digits');
    } else {
      validate();
    }
  };

  return (
    <View style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      <Header
        type="backHeader"
        onPress={() => onBackPress()}
        headerTxt="CONTACT US"
      />

      <View style={styles.background}>
        <KeyboardAwareScrollView
          horizontal={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={styles.scrollView}>
          <View style={styles.bg}>
            <Text style={styles.main_txt}>{header}</Text>

            <Text style={[styles.sub_txt, { marginTop: 16.6 }]}>
              Please fill these field to submit your request.
            </Text>

            <View style={styles.imageView}>
              <Image
                source={require('../assets/images/contactusimg.png')}
                style={styles.image}
              />
            </View>

            <View style={styles.horizontalLine} />

            <FormHeading heading={Messages.your_name} />

            <View style={styles.textinputView}>
              <TextInput
                placeholder={Messages.enter_your_name}
                placeholderTextColor={Colors.txtinputhint_clr}
                style={styles.inputText}
                value={name}
                keyboardType="default"
                returnKeyType="done"
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={(name) => {
                  setName(name);
                  setNameError('');
                }}
              />
            </View>
            {nameError !== '' && <ErrorText text={nameError} />}

            <FormHeading heading={Messages.your_email} />

            <View style={styles.textinputView}>
              <TextInput
                placeholder={Messages.enter_your_email}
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

            <FormHeading heading={Messages.your_num} />

            <View style={styles.textinputView}>
              <TextInput
                placeholder={Messages.enter_your_num}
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

            <FormHeading heading={Messages.your_enquiry} />

            <View style={styles.textinputView1}>
              <TextInput
                placeholder={Messages.enter_your_enquiry}
                placeholderTextColor={Colors.txtinputhint_clr}
                style={styles.inputText}
                value={message}
                keyboardType="default"
                returnKeyType="done"
                autoCapitalize="none"
                autoCorrect={false}
                multiline
                onChangeText={(message) => {
                  setMessage(message);
                  setMessageError('');
                }}
              />
            </View>
            {messageError !== '' && <ErrorText text={messageError} />}

            <TouchableOpacity onPress={() => onSubmitClick()}>
              <View style={styles.signinBtnView}>
                <Text style={styles.signinBtnTxt}>{Messages.submit}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>
      </View>
    </View>
  );
};

export default ContactUsForm;

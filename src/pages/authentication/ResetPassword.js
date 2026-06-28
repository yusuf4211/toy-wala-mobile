/* eslint-disable react/destructuring-assignment */
/* eslint-disable no-lonely-if */
/* eslint-disable no-shadow */
import md5 from 'md5';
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
import Ionicons from 'react-native-vector-icons/Ionicons';
import loaderData from '../../actions/LoaderActions';
import { loadLogoutData } from '../../actions/LogoutActions';
import { loadResetPassData } from '../../actions/ProfileActions';
import ErrorText from '../../components/ErrorText';
import FormHeading from '../../components/FormHeading';
import Header from '../../components/Header';
import TermsAndPolicy from '../../components/TermsAndPolicy';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';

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

const ResetPassword = (props) => {
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [oldPassError, setOldPassError] = useState('');
  const [newPassError, setNewPassError] = useState('');
  const [confirmPassError, setConfirmPassError] = useState('');
  const [show, setShow] = useState(true);
  const [show1, setShow1] = useState(true);
  const [show2, setShow2] = useState(true);
  const dispatch = useDispatch();
  const { RESETPASSDATA, CODE401DATA } = useSelector((props) => props);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setOldPassError('');
      setNewPassError('');
      setConfirmPassError('');
    });

    return unsubscribe;
  }, [props.navigation]);

  useEffect(() => {
    if (RESETPASSDATA !== '') {
      if (RESETPASSDATA.success) {
        // props.navigation.navigate('VerifyOTPScreen', { number });
      } else {
        if (RESETPASSDATA.message === 'Incorrect old password') {
          setOldPassError(RESETPASSDATA.message);
        }
      }
    }
  }, [RESETPASSDATA]);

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

  const submitResetPassDetails = () => {
    dispatch(loaderData(true));
    dispatch(loadResetPassData(md5(oldPass), md5(newPass), props));
  };

  const submitPass = () => {
    setOldPassError('');
    setNewPassError('');
    setConfirmPassError('');
    submitResetPassDetails();
  };

  const onSubmitClick = () => {
    if (oldPass === '') {
      setOldPassError('Please enter your old password');
    } else if (newPass === '') {
      setNewPassError('Please enter your new password');
    } else if (confirmPass === '') {
      setConfirmPassError('Please re-enter your new password');
    } else if (newPass !== confirmPass) {
      setConfirmPassError('New Password and Confirm Password do not match');
    } else {
      submitPass();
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

        <Text style={styles.mainTxt}>{Messages.reset_password}</Text>
        <Text style={styles.subTxt}>{Messages.reset_password_details}</Text>

        <FormHeading heading="Current Password" />

        <View style={[styles.textinputView, { flexDirection: 'row' }]}>
          <TextInput
            placeholder="Enter Current Password"
            placeholderTextColor={Colors.txtinputhint_clr}
            style={[styles.inputText, { flex: 0.88 }]}
            value={oldPass}
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={show}
            onChangeText={(oldPass) => {
              setOldPass(oldPass);
              setOldPassError('');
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
        {oldPassError !== '' && <ErrorText text={oldPassError} />}

        <FormHeading heading="New Password" />

        <View style={[styles.textinputView, { flexDirection: 'row' }]}>
          <TextInput
            placeholder="Enter New Password"
            placeholderTextColor={Colors.txtinputhint_clr}
            style={[styles.inputText, { flex: 0.88 }]}
            value={newPass}
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={show1}
            onChangeText={(newPass) => {
              setNewPass(newPass);
              setNewPassError('');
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
        {newPassError !== '' && <ErrorText text={newPassError} />}

        <FormHeading heading="Confirm Password" />

        <View style={[styles.textinputView, { flexDirection: 'row' }]}>
          <TextInput
            placeholder="Re-Enter Confirm Password"
            placeholderTextColor={Colors.txtinputhint_clr}
            style={[styles.inputText, { flex: 0.88 }]}
            value={confirmPass}
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={show2}
            onChangeText={(confirmPass) => {
              setConfirmPass(confirmPass);
              setConfirmPassError('');
            }}
          />

          <Ionicons
            size={22}
            style={{ flex: 0.12, alignSelf: 'center' }}
            onPress={() => setShow2(!show2)}
            color={Colors.onboardingtxt_clr}
            name={show2 ? 'eye' : 'eye-off'}
          />
        </View>
        {confirmPassError !== '' && <ErrorText text={confirmPassError} />}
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

export default ResetPassword;

/* eslint-disable no-shadow */
/* eslint-disable global-require */
import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import { loadLogoutData } from '../actions/LogoutActions';
import {
  loadUpdateProfileData,
  loadUpdateUsernameData,
} from '../actions/ProfileActions';
import ErrorText from '../components/ErrorText';
import FormHeading from '../components/FormHeading';
import Header from '../components/Header';
import TermsAndPolicy from '../components/TermsAndPolicy';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
  background: {
    flexGrow: 1,
    backgroundColor: Colors.bg_clr,
  },
  bg: {
    flex: 1,
    padding: 20,
  },
  horizontalView: {
    flexDirection: 'row',
    marginTop: 29.5,
    height: 45.2,
  },
  genderView: {
    flex: 1,
    borderRadius: 6,
    borderWidth: 0.3,
    borderColor: 'transparent',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  genderTxt: {
    fontSize: 14,
    letterSpacing: 0.56,
    fontFamily: Fonts.bold,
  },
  image: {
    alignSelf: 'center',
    width: 100,
    height: 100,
  },
  editImg1: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 18,
    height: 18,
  },
  horizontalLine: {
    width: '100%',
    height: 0.5,
    backgroundColor: Colors.favimg_clr,
    marginTop: 37.4,
    marginBottom: 30,
  },
  BtnView: {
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
  BtnTxt: {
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
  editImg: {
    width: 16,
    height: 16,
    tintColor: Colors.app_clr,
    marginTop: 22.3,
  },
  tickImg: {
    width: 16,
    height: 16,
    tintColor: Colors.bannertxt_clr1,
    marginTop: 22.3,
    marginRight: 8,
  },
  crossImg: {
    width: 12,
    height: 12,
    tintColor: Colors.app_clr,
    marginTop: 22.3,
    marginLeft: 8,
  },
});

const EditAccount = (props) => {
  const [name, setName] = useState('');
  const [bio, setBio] = useState(`You haven't entered any bio.`);
  const [gender, setGender] = useState('');
  const [nameError, setNameError] = useState('');
  const [bioError, setBioError] = useState('');
  const [genderError, setGenderError] = useState('');
  const [username, setUsername] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [bgClr1, setBgClr1] = useState(Colors.txtinputbg_clr);
  const [bgClr2, setBgClr2] = useState(Colors.txtinputbg_clr);
  const [txtClr1, setTxtClr1] = useState(Colors.searchborder_clr);
  const [txtClr2, setTxtClr2] = useState(Colors.searchborder_clr);
  const [textDisable, setTextDisable] = useState(false);
  const [usereditvisible, setUserEditVisible] = useState(true);
  const dispatch = useDispatch();
  const { PROFILEDATA, CODE401DATA, UPDATEUSERNAMEDATA } = useSelector(
    (state) => state
  );

  useEffect(() => {
    if (CODE401DATA !== 0) {
      dispatch(loadLogoutData(props.navigation, 'error'));
    }
  }, [CODE401DATA]);

  useEffect(() => {
    if (PROFILEDATA !== '') {
      if (PROFILEDATA.success) {
        setName(
          `${PROFILEDATA.data.user.firstName} ${PROFILEDATA.data.user.lastName}`
        );
        if (PROFILEDATA.data.user.bio === '') {
          setBio(`You haven't entered any bio.`);
        } else {
          setBio(PROFILEDATA.data.user.bio);
        }

        setUsername(PROFILEDATA.data.user.username);

        if (PROFILEDATA.data.user.gender === 'male') {
          setBgClr1(Colors.app_clr);
          setBgClr2(Colors.txtinputbg_clr);
          setTxtClr1(Colors.white_clr);
          setTxtClr2(Colors.searchborder_clr);
          setGender('male');
        } else if (PROFILEDATA.data.user.gender === 'female') {
          setBgClr1(Colors.txtinputbg_clr);
          setBgClr2(Colors.app_clr);
          setTxtClr1(Colors.searchborder_clr);
          setTxtClr2(Colors.white_clr);
          setGender('female');
        }
      } else {
        setName('');
        setBio(`You haven't entered any bio.`);
        setGender('');
        setUsername('');
      }
    } else {
      setName('');
      setBio(`You haven't entered any bio.`);
      setGender('');
      setUsername('');
    }
  }, [PROFILEDATA]);

  useEffect(() => {
    if (UPDATEUSERNAMEDATA !== '') {
      if (!UPDATEUSERNAMEDATA.success) {
        if (
          UPDATEUSERNAMEDATA.message === 'Invalid parameter provided - username'
        ) {
          setUsernameError('Username must contain at least 5 characters');
        } else {
          setUsernameError(UPDATEUSERNAMEDATA.message);
        }
      }
    }
  }, [UPDATEUSERNAMEDATA]);

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
  };

  const onClickGender = (value) => {
    if (value === 'boy') {
      setBgClr1(Colors.app_clr);
      setBgClr2(Colors.txtinputbg_clr);
      setTxtClr1(Colors.white_clr);
      setTxtClr2(Colors.searchborder_clr);
      setGender('male');
    } else if (value === 'girl') {
      setBgClr1(Colors.txtinputbg_clr);
      setBgClr2(Colors.app_clr);
      setTxtClr1(Colors.searchborder_clr);
      setTxtClr2(Colors.white_clr);
      setGender('female');
    }
  };

  const submitDetails = () => {
    dispatch(loadUpdateProfileData(name, bio, gender, props));
  };

  const onSubmitClick = () => {
    if (name === '') {
      setNameError(Messages.empty_name);
    } else if (bio === '') {
      setBioError(Messages.empty_bio);
    } else if (gender === '') {
      setGenderError('Please select gender');
    } else {
      setNameError('');
      setBioError('');
      setGenderError('');
      setUsernameError('');
      submitDetails();
    }
  };

  const onUserEditClick = () => {
    setTextDisable(true);
    setUserEditVisible(false);
  };

  const onUserTickClick = () => {
    if (username === '') {
      setUsernameError(Messages.empty_user_name);
    } else if (username.length < 5) {
      setUsernameError('Username must contain at least 5 characters');
    } else {
      setTextDisable(false);
      setUserEditVisible(true);
      setUsernameError('');
      dispatch(loadUpdateUsernameData(username));
    }
  };

  const onUserCrossClick = () => {
    if (username !== '') {
      setTextDisable(false);
      setUserEditVisible(true);
      setUsernameError('');
      setUsername(PROFILEDATA.data.user.username);
    } else {
      setTextDisable(true);
      setUserEditVisible(false);
      setUsernameError(Messages.empty_user_name);
      setUsername('');
    }
  };

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      resetScrollToCoords={{ x: 0, y: 0 }}
      contentContainerStyle={styles.background}
      scrollEnabled>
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
            headerTxt=""
          />

          <FormHeading heading="Name" />

          <View style={styles.textinputView}>
            <TextInput
              placeholder={Messages.empty_name}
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

          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <FormHeading heading={Messages.user_name} />

            {usereditvisible ? (
              <TouchableOpacity onPress={() => onUserEditClick()}>
                <Image
                  style={styles.editImg}
                  source={require('../assets/images/edit.png')}
                />
              </TouchableOpacity>
            ) : (
              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity onPress={() => onUserTickClick()}>
                  <Image
                    style={styles.tickImg}
                    source={require('../assets/images/tick.png')}
                  />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onUserCrossClick()}>
                  <Image
                    style={styles.crossImg}
                    source={require('../assets/images/cross.png')}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>

          <View style={styles.textinputView}>
            <TextInput
              placeholder={Messages.empty_user_name}
              placeholderTextColor={Colors.txtinputhint_clr}
              style={styles.inputText}
              value={username}
              keyboardType="default"
              returnKeyType="done"
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={(username) => {
                setUsername(username);
                setUsernameError('');
              }}
              editable={textDisable}
            />
          </View>
          {usernameError !== '' && <ErrorText text={usernameError} />}

          <View style={styles.horizontalView}>
            <TouchableOpacity
              onPress={() => onClickGender('boy')}
              style={[
                styles.genderView,
                { marginRight: 6, backgroundColor: bgClr1 },
              ]}>
              <View>
                <Text style={[styles.genderTxt, { color: txtClr1 }]}>Boy</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onClickGender('girl')}
              style={[
                styles.genderView,
                { marginLeft: 6, backgroundColor: bgClr2 },
              ]}>
              <View>
                <Text style={[styles.genderTxt, { color: txtClr2 }]}>Girl</Text>
              </View>
            </TouchableOpacity>
          </View>
          {genderError !== '' && <ErrorText text={genderError} />}

          <FormHeading heading="Bio" />

          <View style={styles.textinputView}>
            <TextInput
              placeholder="Enter Bio"
              placeholderTextColor={Colors.txtinputhint_clr}
              style={styles.inputText}
              value={bio}
              keyboardType="default"
              returnKeyType="done"
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={(bio) => {
                setBio(bio);
                setBioError('');
              }}
            />
          </View>
          {bioError !== '' && <ErrorText text={bioError} />}

          <TouchableOpacity onPress={() => onSubmitClick()}>
            <View style={styles.BtnView}>
              <Text style={styles.BtnTxt}>Save Details</Text>
            </View>
          </TouchableOpacity>

          <TermsAndPolicy marginTop={22.7} />
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default EditAccount;

import React from 'react';
import { Dimensions, StatusBar, StyleSheet, Text, View } from 'react-native';
import Form from '../../components/Form';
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
});

const EditNumber = (props) => {
  const fullHeight = Dimensions.get('window').height;

  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    props.navigation.goBack();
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

        <Text style={styles.mainTxt}>{Messages.change_phone_number}</Text>
        <Text style={styles.subTxt}>
          {Messages.change_phone_number_details}
        </Text>

        <Form
          heading="New Phone Number"
          hint="Enter New Phone Number"
          height={38}
        />
      </View>

      <View style={styles.signinBtnView}>
        <Text style={styles.signinBtnTxt}>{Messages.submit}</Text>
      </View>

      <TermsAndPolicy marginTop={22.7} />
    </View>
  );
};

export default EditNumber;

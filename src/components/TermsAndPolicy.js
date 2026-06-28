/* eslint-disable react/jsx-curly-newline */
/* eslint-disable react/destructuring-assignment */
import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Linking,
} from 'react-native';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tncTxt: {
    color: Colors.onboardingtxt_clr,
    fontSize: 14,
    fontFamily: Fonts.regular,
    textAlign: 'center',
  },
});

const TermsAndPolicy = (props) => (
  <View>
    <StatusBar
      backgroundColor={Colors.app_clr}
      barStyle="light-content"
      translucent={false}
    />

    <View style={[styles.horizontalView, { marginTop: props.marginTop }]}>
      <TouchableOpacity
        onPress={() =>
          Linking.openURL('https://toyvala.com/term-and-condition')
        }>
        <Text style={styles.tncTxt}>{Messages.termsandcondition}</Text>
      </TouchableOpacity>

      <Text style={styles.tncTxt}> | </Text>

      <TouchableOpacity
        onPress={() => Linking.openURL('https://toyvala.com/privacy')}>
        <Text style={styles.tncTxt}>{Messages.privacy_policy}</Text>
      </TouchableOpacity>
    </View>
  </View>
);

export default TermsAndPolicy;

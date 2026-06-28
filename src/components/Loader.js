/* eslint-disable react/destructuring-assignment */
import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
  Modal,
} from 'react-native';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderBg: {
    backgroundColor: Colors.white_clr,
    borderRadius: 10,
    height: 110,
    width: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderTxt: {
    textAlign: 'center',
    padding: 8,
    color: Colors.black_clr,
    fontSize: 13,
    fontFamily: Fonts.medium,
  },
});

const Loader = (props) => (
  <>
    {props.isLoading && (
      <Modal
        transparent
        animationType="none"
        visible={props.isLoading}
        onRequestClose={() => {
          console.log('close modal');
        }}>
        <StatusBar
          backgroundColor={Colors.app_clr}
          barStyle="light-content"
          translucent={false}
        />
        <View style={styles.background}>
          <View style={styles.loaderBg}>
            <ActivityIndicator size="large" color={Colors.app_clr} />
            <Text style={styles.loaderTxt}>Loading...</Text>
          </View>
        </View>
      </Modal>
    )}
  </>
);

export default Loader;

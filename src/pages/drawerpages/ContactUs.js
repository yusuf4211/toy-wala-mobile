/* eslint-disable react/jsx-curly-newline */
/* eslint-disable global-require */
import React from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';
import Fonts from '../../constants/Fonts';
import Messages from '../../constants/Messages';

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
    marginBottom: 19.1,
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
});

const ContactUs = ({ navigation }) => {
  /**
   * TODO: this function is used to navigate to home screen
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  const onBackPress = () => {
    navigation.goBack();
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
        <ScrollView
          horizontal={false}
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}>
          <View style={styles.bg}>
            <Text style={styles.main_txt}>HELP CENTER</Text>

            <Text style={[styles.sub_txt, { marginTop: 16.6 }]}>
              Please get in touch and we will be happy to help you
            </Text>

            <View style={styles.imageView}>
              <Image
                source={require('../../assets/images/contactusimg.png')}
                style={styles.image}
              />
            </View>

            <View style={styles.horizontalLine} />

            <Text style={styles.heading}>
              MORE QUERIES RELATED TO YOUR EXPERIENCE
            </Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ContactUsFormScreen', {
                  header: Messages.payment_refund,
                })
              }>
              <View style={styles.horizontalView}>
                <Text style={styles.sub_txt}>{Messages.payment_refund}</Text>

                <Entypo
                  size={23}
                  color={Colors.app_clr}
                  name="chevron-right"
                  style={{ alignSelf: 'center' }}
                />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ContactUsFormScreen', {
                  header: Messages.offers,
                })
              }>
              <View style={[styles.horizontalView, { marginTop: 12.6 }]}>
                <Text style={styles.sub_txt}>{Messages.offers}</Text>

                <Entypo
                  size={23}
                  color={Colors.app_clr}
                  name="chevron-right"
                  style={{ alignSelf: 'center' }}
                />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ContactUsFormScreen', {
                  header: Messages.manage_account1,
                })
              }>
              <View style={[styles.horizontalView, { marginTop: 12.6 }]}>
                <Text style={styles.sub_txt}>{Messages.manage_account1}</Text>

                <Entypo
                  size={23}
                  color={Colors.app_clr}
                  name="chevron-right"
                  style={{ alignSelf: 'center' }}
                />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ContactUsFormScreen', {
                  header: Messages.other,
                })
              }>
              <View style={[styles.horizontalView, { marginTop: 12.6 }]}>
                <Text style={styles.sub_txt}>{Messages.other}</Text>

                <Entypo
                  size={23}
                  color={Colors.app_clr}
                  name="chevron-right"
                  style={{ alignSelf: 'center' }}
                />
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default ContactUs;

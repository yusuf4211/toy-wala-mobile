/* eslint-disable global-require */
/* eslint-disable react/destructuring-assignment */
import React from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';

const styles = StyleSheet.create({
  headerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: Colors.yellow_clr,
    ...Platform.select({
      ios: {
        height: 80,
        shadowColor: Colors.black_clr,
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
      },
      android: {
        height: 80,
        elevation: 10,
      },
    }),
  },
  headerView: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
    ...Platform.select({
      ios: {
        // marginTop: 25,
        marginTop: 0,
      },
      android: {
        marginTop: 0,
      },
    }),
  },
  headertxt: {
    color: Colors.white_clr,
    textAlign: 'center',
    fontSize: 18,
    paddingRight: 0,
    fontFamily: Fonts.bold,
    letterSpacing: 0.36,
  },
  drawerImg: {
    width: 18,
    height: 16,
    tintColor: Colors.white_clr,
  },
  locationView: {
    flex: 0.9,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginLeft: 18.7,
  },
  deliveryTxt: {
    fontSize: 11,
    fontFamily: Fonts.regular,
    color: Colors.black_clr,
    textAlign: 'left',
    marginLeft: 5.7,
  },
  currentlocationView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4.8,
    backgroundColor: Colors.white_clr,
    width: '100%',
    height: 32,
    alignItems: 'center',
    paddingLeft: 11,
    paddingRight: 15,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  currentlocationTxt: {
    fontSize: 11,
    fontFamily: Fonts.medium,
    color: Colors.header_clr,
    textAlign: 'left',
    marginLeft: 5.4,
  },
  image: {
    width: 16,
    height: 16,
    tintColor: Colors.locationicon_clr,
  },
});

const Header = (props) => {
  if (props.type === 'drawerHeader') {
    return (
      <SafeAreaView>
        <View style={styles.headerStyle}>
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => props.onPress()}>
              <Image
                source={require('../assets/images/drawerIcon.png')}
                style={styles.drawerImg}
              />
            </TouchableOpacity>
          </View>

          <View style={{ flex: 0.9 }}>
            <Text style={[styles.headertxt, { paddingRight: 47 }]}>
              {props.headerTxt}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }
  if (props.type === 'backHeader') {
    return (
      <SafeAreaView>
        <View style={[styles.headerStyle, { height: 60 }]}>
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => props.onPress()}>
              <Entypo size={30} color={Colors.white_clr} name="chevron-left" />
            </TouchableOpacity>
          </View>

          <View style={{ flex: 0.9 }}>
            <Text style={[styles.headertxt, { paddingRight: 47 }]}>
              {props.headerTxt}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }
  if (props.type === 'nullHeader') {
    return (
      <SafeAreaView>
        <View>
          <TouchableOpacity onPress={() => props.onPress()}>
            <Entypo size={30} color={Colors.app_clr} name="chevron-left" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  if (props.type === 'homeHeader') {
    return (
      <SafeAreaView>
        <View
          style={[
            styles.headerStyle,
            { backgroundColor: Colors.homeheaderbg_clr, paddingRight: 20.4 },
          ]}>
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => props.onPress()}>
              <Image
                source={require('../assets/images/drawerIcon.png')}
                style={styles.drawerImg}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.locationView}>
            <Text style={styles.deliveryTxt}>Delivery Location</Text>
            <View style={styles.currentlocationView}>
              <View style={{ flexDirection: 'row' }}>
                <Image
                  source={require('../assets/images/address.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
                <Text style={styles.currentlocationTxt}>
                  Deliver to Nikhil - Gurgaon 122012
                </Text>
              </View>
              <Image
                source={require('../assets/images/downarrow.png')}
                style={[styles.image, { tintColor: Colors.app_clr }]}
                resizeMode="contain"
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return null;
};

export default Header;

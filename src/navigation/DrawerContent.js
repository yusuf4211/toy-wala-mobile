/* eslint-disable no-shadow */
/* eslint-disable global-require */
/* eslint-disable react/jsx-props-no-spreading */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Alert,
  Linking,
  TouchableOpacity
} from 'react-native';
import { Drawer } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { loadLogoutData } from '../actions/LogoutActions';
import Colors from '../constants/Colors';
import {
  ABOUT_US_URL,
  RATE_US_URL,
  RETURN_URL,
  TERMS_URL,
} from '../constants/Constants';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    backgroundColor: Colors.yellow_clr,
  },
  userInfoSection: {
    flexDirection: 'row',
    padding: 20,
  },
  drawerSection: {
    marginTop: 15,
  },
  bottomDrawerSection: {
    marginBottom: 15,
    borderTopColor: '#f4f4f4',
    borderTopWidth: 1,
  },
  headertext: {
    color: Colors.text_clr,
    fontSize: 18,
    textAlign: 'left',
    fontFamily: Fonts.mediumItalic,
  },
  labelStyle: {
    color: Colors.wishlisttxt_clr,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
  },
  footerLabelStyle: {
    color: Colors.drawerfootertxt_clr,
    fontSize: 14,
    fontWeight: '500',
    fontFamily: Fonts.robotoMedium,
  },
  image: {
    tintColor: Colors.wishlisttxt_clr,
    width: 12,
    height: 12,
  },
  drawerpic: {
    alignSelf: 'center',
    width: '100%',
    height: 182.3,
  },
});

const DrawerContent = (props) => {
  const [username, setUsername] = useState('GUEST');
  const dispatch = useDispatch();

  async function showUsername() {
    const username = await AsyncStorage.getItem('username');
    if (username === '' || username === null) setUsername('GUEST');
    else setUsername(username);
  }

  useEffect(() => {
    showUsername();
  }, []);

  return (
    <SafeAreaView style={styles.drawerContent}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />
      <ScrollView {...props}>
        <View style={styles.drawerContent}>
          <View style={styles.userInfoSection}>
            <Image
              source={require('../assets/images/profilepic.png')}
              style={{ width: 50, height: 50 }}
              resizeMode="contain"
            />
            <View style={{ justifyContent: 'center', marginLeft: 12 }}>
              <Text style={styles.headertext}>HI, {username}</Text>
            </View>
          </View>

          <Drawer.Section style={styles.drawerSection}>
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/account.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.manage_account}
              labelStyle={styles.labelStyle}
              onPress={() => {
                props.navigation.navigate('MyAccountScreen');
              }}
            />
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/address.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.manage_addres}
              labelStyle={styles.labelStyle}
              onPress={() => {
                props.navigation.navigate('MyAddressesScreen');
              }}
            />
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/cart.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.my_cart1}
              labelStyle={styles.labelStyle}
              onPress={() => {
                props.navigation.navigate('MyCartScreen');
              }}
            />
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/wishlist.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.my_wishlist}
              labelStyle={styles.labelStyle}
              onPress={() => {
                props.navigation.navigate('MyWishlistScreen');
              }}
            />
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/myorders.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.my_orders}
              labelStyle={styles.labelStyle}
              onPress={() => {
                props.navigation.navigate('MyOrdersScreen');
              }}
            />
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/tnc.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.about_us}
              labelStyle={styles.labelStyle}
              onPress={() => {
                Linking.openURL(ABOUT_US_URL);
              }}
            />
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/contactus.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.contact_us}
              labelStyle={styles.labelStyle}
              onPress={() => {
                props.navigation.navigate('ContactUsScreen');
              }}
            />
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/rateus.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.rate_us}
              labelStyle={styles.labelStyle}
              onPress={() => {
                Linking.openURL(RATE_US_URL);
              }}
            />
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/tnc.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.termsnconditions}
              labelStyle={styles.labelStyle}
              onPress={() => {
                Linking.openURL(TERMS_URL);
              }}
            />
            {/* <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/tnc.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.refund}
              labelStyle={styles.labelStyle}
              onPress={() => {
                Linking.openURL(RETURN_URL);
              }}
            /> */}
            <DrawerItem
              icon={() => (
                <Image
                  source={require('../assets/images/logout.png')}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
              label={Messages.sign_out}
              labelStyle={styles.labelStyle}
              onPress={() => {
                Alert.alert(
                  '',
                  Messages.alert_texts.logout,
                  [
                    {
                      text: 'Cancel',
                      onPress: () => console.log('Cancel Pressed'),
                      style: 'cancel',
                    },
                    {
                      text: 'OK',
                      onPress: () => {
                        dispatch(loadLogoutData(props.navigation, 'logout'));
                      },
                    },
                  ],
                  { cancelable: false }
                );
              }}
            />

            <Image
              source={require('../assets/images/drawerpic.png')}
              style={styles.drawerpic}
              resizeMode="contain"
            />
          </Drawer.Section>
        </View>
      </ScrollView>
      <Drawer.Section style={styles.bottomDrawerSection}>
        <DrawerItem
          label={Messages.follow_us}
          labelStyle={styles.footerLabelStyle}
          onPress={() => {
            // props.navigation.navigate('Home');
          }}
        />

        <View
          style={{
            flexDirection: 'row',
            // marginLeft: 15,
                }}>
          {/* <Image
            source={require('../assets/images/twitter.png')}
            style={{ width: 28.2, height: 28.2 }}
          /> */}
          <TouchableOpacity onPress={()=>Linking.openURL('https://www.facebook.com/toyvala11')}>
          <Image
            source={require('../assets/images/facebook.png')}
            style={{ marginLeft: 15, width: 28.2, height: 28.2 }}
          />
          </TouchableOpacity>
          <TouchableOpacity onPress = {()=>Linking.openURL('https://instagram.com/toyvala11?r=nametag')}>
          
          <Image
            source={require('../assets/images/instagram.png')}
            style={{ marginLeft: 15, width: 28.2, height: 28.2 }}
          />
          </TouchableOpacity>
          {/* <Image
            source={require('../assets/images/playstore.png')}
            style={{ marginLeft: 15, width: 28.2, height: 28.2 }}
          /> */}
        </View>
      </Drawer.Section>
    </SafeAreaView>
  );
};

export default DrawerContent;

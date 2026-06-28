/* eslint-disable react/jsx-curly-newline */
/* eslint-disable global-require */
import React, { useEffect } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { loadLogoutData } from '../../actions/LogoutActions';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';
import Messages from '../../constants/Messages';
import {
  loadAddressData,
  loadDeleteAddressData,
} from '../../actions/AddressActions';
import Fonts from '../../constants/Fonts';

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  bg: {
    flex: 1,
    padding: 15,
  },
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: Colors.white_clr,
    height: 36.7,
    marginBottom: 18.2,
    borderWidth: 1,
    borderColor: Colors.border_clr,
  },
  horizontalView1: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginTop: 0,
  },
  addAddressTxt: {
    fontSize: 16,
    color: Colors.app_clr,
    fontWeight: '600',
    marginLeft: 8,
    fontFamily: Fonts.semiBold,
  },
  addressDetailsView: {
    width: '100%',
    borderColor: Colors.border_clr,
    borderRadius: 3,
    borderWidth: 1,
    // height: 272,
    marginTop: 11,
    padding: 15,
  },
  image: {
    width: 16,
    height: 18,
  },
  addressTxt: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.heading_clr,
    fontFamily: Fonts.bold,
    letterSpacing: 0.28,
  },
  horizontalView2: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginLeft: 13,
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.line_clr,
    marginTop: 20,
    marginBottom: 15,
  },
  emptybg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.bg_clr,
  },
  emptytext: {
    color: Colors.heading_clr,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  btnView: {
    backgroundColor: Colors.app_clr,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'transparent',
    borderWidth: 1,
    borderRadius: 6,
    marginTop: 20,
    height: 45,
    width: '60%',
    marginHorizontal: 20,
  },
  btnText: {
    color: Colors.white_clr,
    fontSize: 14,
    fontFamily: Fonts.bold,
    letterSpacing: 0.46,
  },
});

const MyAddresses = ({ navigation }) => {
  const dispatch = useDispatch();
  const { ADDRESSDATA, CODE401DATA } = useSelector((state) => state);

  /**
   * TODO: this function is used to load address data whenever this screen is focused
   * @version 1.0.0
   * @author [Vernika Garg]
   * @param NIL
   */
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch(loadAddressData());
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (CODE401DATA !== 0) {
      dispatch(loadLogoutData(navigation, 'error'));
    }
  }, [CODE401DATA]);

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
        headerTxt={Messages.my_addresses_header}
      />

      <View style={styles.background}>
        {ADDRESSDATA.length > 0 ? (
          <ScrollView
            horizontal={false}
            showsVerticalScrollIndicator={false}
            style={styles.scrollView}>
            <View style={styles.bg}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('NewAddressScreen', { comefrom: 'new' })
                }>
                <View style={[styles.horizontalView, { marginTop: 15 }]}>
                  <SimpleLineIcons
                    name="plus"
                    size={18}
                    color={Colors.app_clr}
                  />
                  <Text style={styles.addAddressTxt}>
                    {Messages.add_new_address}
                  </Text>
                </View>
              </TouchableOpacity>

              {ADDRESSDATA.map((item) => (
                <View key={item.addressId} style={styles.addressDetailsView}>
                  <View style={styles.horizontalView1}>
                    <MaterialIcons
                      name="home"
                      size={20}
                      color={Colors.heading_clr}
                    />
                    <View style={styles.horizontalView2}>
                      <View style={{ flexDirection: 'column', flex: 0.8 }}>
                        <Text style={styles.addressTxt}>
                          {Messages.delivery_address} ({item.type})
                        </Text>
                        <Text
                          style={[
                            styles.addressTxt,
                            {
                              marginTop: 10,
                              fontFamily: Fonts.medium,
                            },
                          ]}>
                          {item.firstName} {item.lastName}
                        </Text>
                        <Text
                          style={[
                            styles.addressTxt,
                            { fontFamily: Fonts.medium },
                          ]}>
                          {item.area}, {item.city}, {item.state},
                        </Text>
                        <Text
                          style={[
                            styles.addressTxt,
                            { fontFamily: Fonts.medium },
                          ]}>
                          Pincode {item.pincode}
                        </Text>
                      </View>
                      <View style={{ flexDirection: 'row', flex: 0.2 }}>
                        <TouchableOpacity
                          onPress={() =>
                            navigation.navigate('NewAddressScreen', {
                              comefrom: 'edit',
                              fName: item.firstName,
                              lName: item.lastName,
                              eNumber: item.mobile,
                              eArea: item.area,
                              eLandmark: item.landmark,
                              pincode: item.pincode,
                              eState: item.state,
                              eCity: item.city,
                              eType: item.type,
                              addressId: item.addressId,
                            })
                          }>
                          <Image
                            style={styles.image}
                            source={require('../../assets/images/edit.png')}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() =>
                            Alert.alert(
                              '',
                              Messages.alert_texts.address,
                              [
                                {
                                  text: 'Cancel',
                                  onPress: () => console.log('cancel pressed'),
                                },
                                {
                                  text: 'OK',
                                  onPress: () => {
                                    dispatch(
                                      loadDeleteAddressData(item.addressId)
                                    );
                                  },
                                },
                              ],
                              { cancelable: false }
                            )
                          }>
                          <Image
                            style={[styles.image, { marginLeft: 15 }]}
                            source={require('../../assets/images/delete.png')}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        ) : (
          <View style={styles.emptybg}>
            <Text style={styles.emptytext}>
              You {`haven't`} added your address
            </Text>

            <View style={styles.btnView}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('NewAddressScreen', { comefrom: 'new' })
                }>
                <Text style={styles.btnText}>Add New Address</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default MyAddresses;

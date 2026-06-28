/* eslint-disable global-require */
/* eslint-disable react/jsx-curly-newline */
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Text, Image } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
  horizontalView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18.6,
    borderRadius: 6,
    backgroundColor: Colors.white_clr,
    height: 36.7,
    marginBottom: 18.2,
    borderWidth: 1,
    borderColor: Colors.border_clr,
  },
  addAddressTxt: {
    fontSize: 16,
    color: Colors.app_clr,
    fontWeight: '600',
    marginLeft: 8,
    fontFamily: Fonts.semiBold,
    lineHeight: 26,
    letterSpacing: 0.32,
  },
  addressView: {
    borderRadius: 5,
    borderColor: Colors.border_clr,
    borderWidth: 1,
    width: '100%',
    alignSelf: 'baseline',
    flexDirection: 'column',
    marginBottom: 20,
  },
  horizontalView1: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 18.9,
  },
  nameAddTxt: {
    fontFamily: Fonts.bold,
    fontSize: 14,
    lineHeight: 16.5,
    letterSpacing: 0.28,
    color: Colors.wishlisttxt_clr,
    flex: 0.8,
  },
  btnView: {
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnTxt: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 26,
    letterSpacing: 0.32,
  },
  horizontalView2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addressDetailsView: {
    width: '100%',
    borderColor: Colors.border_clr,
    borderRadius: 3,
    borderWidth: 1,
    alignSelf: 'baseline',
    marginTop: 11,
    marginBottom: 20,
  },
  editImg: {
    width: 13.7,
    height: 13.7,
    tintColor: Colors.app_clr,
  },
  deleteImg: {
    width: 10.7,
    height: 13.7,
    tintColor: Colors.delete_clr,
    marginLeft: 17.2,
  },
  addressTxt: {
    fontSize: 14,
    color: Colors.wishlisttxt_clr,
    fontFamily: Fonts.extraBold,
    letterSpacing: 0.28,
    lineHeight: 26,
  },
  subaddressTxt: {
    fontSize: 14,
    color: Colors.onboardingtxt_clr,
    fontFamily: Fonts.regular,
    letterSpacing: 0.28,
    lineHeight: 20,
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.line_clr,
    marginTop: 20,
    marginBottom: 15,
  },
});

const AddressList = (props) => {
  const [addressData, setAddressData] = useState([]);
  const [visible, setVisible] = useState(false);
  const [selectedindex, setSelectedIndex] = useState(-1);
  const [selectedindex1, setSelectedIndex1] = useState(-1);

  useEffect(() => {
    setAddressData([
      {
        id: 1,
        name: 'Shashank Mishra',
        deliveryAdd: 'House No. 888, Sector 55, Gurugram, Haryana , 122006',
        billingAdd: 'House No. 888, Sector 55, Gurugram, Haryana , 122006',
      },
      {
        id: 2,
        name: 'Shashank Mishra',
        deliveryAdd: 'Rohini, Delhi or Ghaziabad, Uttar Pradesh, 201012',
        billingAdd: 'Rohini, Delhi or Ghaziabad, Uttar Pradesh, 201012',
      },
    ]);
  }, []);

  const showAddress = (item, index) => {
    if (item.id === index + 1) {
      setSelectedIndex(index);
      setVisible(true);
    } else {
      setSelectedIndex(-1);
      setVisible(false);
    }
  };

  const closeAddress = (item, index) => {
    if (item.id === index + 1) {
      setVisible(false);
    } else {
      setVisible(true);
    }
  };

  const selectAddress = (item, index) => {
    if (item.id === index + 1) {
      setSelectedIndex1(index);
    } else {
      setSelectedIndex1(-1);
    }
  };

  return (
    <>
      <TouchableOpacity
        onPress={() =>
          props.navigation.navigate('NewAddressScreen', { comefrom: 'new' })
        }>
        <View style={styles.horizontalView}>
          <Entypo name="plus" size={18} color={Colors.app_clr} />
          <Text style={styles.addAddressTxt}>{Messages.add_new_address}</Text>
        </View>
      </TouchableOpacity>

      {addressData.map((item, index) =>
        item.id === selectedindex + 1 && visible ? (
          <View key={item.id} style={styles.addressDetailsView}>
            <View style={{ padding: 15 }}>
              <View style={styles.horizontalView2}>
                <MaterialIcons name="home" size={20} color={Colors.app_clr} />

                <TouchableOpacity onPress={() => closeAddress(item, index)}>
                  <MaterialIcons
                    name="keyboard-arrow-up"
                    size={30}
                    color={Colors.app_clr}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.horizontalView2}>
                <Text style={styles.addressTxt}>
                  {Messages.delivery_address}
                </Text>

                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity
                    onPress={() =>
                      props.navigation.navigate('NewAddressScreen', {
                        comefrom: 'edit',
                      })
                    }>
                    <Image
                      style={styles.editImg}
                      source={require('../assets/images/edit.png')}
                    />
                  </TouchableOpacity>
                  <Image
                    style={styles.deleteImg}
                    source={require('../assets/images/delete.png')}
                  />
                </View>
              </View>

              <Text style={[styles.subaddressTxt, { marginTop: 5 }]}>
                {item.name}
              </Text>
              <Text style={styles.subaddressTxt}>{item.deliveryAdd}</Text>

              <View style={styles.horizontalLine} />

              <MaterialIcons name="home" size={20} color={Colors.app_clr} />

              <View style={styles.horizontalView2}>
                <Text style={styles.addressTxt}>
                  {Messages.billing_address}
                </Text>

                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity
                    onPress={() =>
                      props.navigation.navigate('NewAddressScreen', {
                        comefrom: 'edit',
                      })
                    }>
                    <Image
                      style={styles.editImg}
                      source={require('../assets/images/edit.png')}
                    />
                  </TouchableOpacity>
                  <Image
                    style={styles.deleteImg}
                    source={require('../assets/images/delete.png')}
                  />
                </View>
              </View>

              <Text style={[styles.subaddressTxt, { marginTop: 5 }]}>
                {item.name}
              </Text>
              <Text style={styles.subaddressTxt}>{item.billingAdd}</Text>
            </View>

            <TouchableOpacity onPress={() => selectAddress(item, index)}>
              {item.id === selectedindex1 + 1 ? (
                <View
                  style={[styles.btnView, { backgroundColor: Colors.app_clr }]}>
                  <Text style={[styles.btnTxt, { color: Colors.white_clr }]}>
                    Selected Address
                  </Text>
                </View>
              ) : (
                <View
                  style={[
                    styles.btnView,
                    { backgroundColor: Colors.favimg_clr },
                  ]}>
                  <Text
                    style={[styles.btnTxt, { color: Colors.wishlisttxt_clr }]}>
                    Select Address
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.addressView}>
            <View style={styles.horizontalView1}>
              <MaterialIcons
                name="home"
                size={20}
                color={Colors.app_clr}
                style={{ flex: 0.1 }}
              />

              <Text style={styles.nameAddTxt}>
                {item.name} - {item.deliveryAdd}
              </Text>

              <TouchableOpacity
                style={{ flex: 0.1 }}
                onPress={() => showAddress(item, index)}>
                <MaterialIcons
                  name="keyboard-arrow-down"
                  size={30}
                  color={Colors.app_clr}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => selectAddress(item, index)}>
              {item.id === selectedindex1 + 1 ? (
                <View
                  style={[styles.btnView, { backgroundColor: Colors.app_clr }]}>
                  <Text style={[styles.btnTxt, { color: Colors.white_clr }]}>
                    Selected Address
                  </Text>
                </View>
              ) : (
                <View
                  style={[
                    styles.btnView,
                    { backgroundColor: Colors.favimg_clr },
                  ]}>
                  <Text
                    style={[styles.btnTxt, { color: Colors.wishlisttxt_clr }]}>
                    Select Address
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        )
      )}
    </>
  );
};

export default AddressList;

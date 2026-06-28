/* eslint-disable no-underscore-dangle */
/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import HTMLView from 'react-native-htmlview';
import Colors from '../constants/Colors';
import Fonts from '../constants/Fonts';
import Messages from '../constants/Messages';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.bg_clr,
  },
  tabBarBg: {
    width: '100%',
    height: 45,
    backgroundColor: Colors.bg_clr,
    marginTop: 25,
    flexDirection: 'row',
  },
  tabView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabTxt: {
    fontSize: 13,
    fontFamily: Fonts.bold,
    textAlign: 'center',
  },
  detailsTxt: {
    fontSize: 12,
    fontFamily: Fonts.regular,
    color: Colors.onboardingtxt_clr,
    marginTop: 13.2,
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  horizontalView: {
    flexDirection: 'row',
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.line_clr,
    marginTop: 5,
  },
});

const TabBar = (props) => {
  const [textcolor1, setTextColor1] = useState(Colors.heading_clr);
  const [textcolor2, setTextColor2] = useState(Colors.border_clr);
  const [textcolor3, setTextColor3] = useState(Colors.border_clr);
  const [bordercolor1, setBorderColor1] = useState(Colors.app_clr);
  const [bordercolor2, setBorderColor2] = useState(Colors.border_clr);
  const [bordercolor3, setBorderColor3] = useState(Colors.border_clr);
  const [borderwidth1, setBorderWidth1] = useState(3);
  const [borderwidth2, setBorderWidth2] = useState(1);
  const [borderwidth3, setBorderWidth3] = useState(1);
  const [type, setType] = useState(1);

  const onTabClick = (value) => {
    if (value === '1') {
      setTextColor1(Colors.heading_clr);
      setTextColor2(Colors.border_clr);
      setTextColor3(Colors.border_clr);
      setBorderColor1(Colors.app_clr);
      setBorderColor2(Colors.border_clr);
      setBorderColor3(Colors.border_clr);
      setBorderWidth1(3);
      setBorderWidth2(1);
      setBorderWidth3(1);
      setType(1);
    } else if (value === '2') {
      setTextColor1(Colors.border_clr);
      setTextColor2(Colors.heading_clr);
      setTextColor3(Colors.border_clr);
      setBorderColor1(Colors.border_clr);
      setBorderColor2(Colors.app_clr);
      setBorderColor3(Colors.border_clr);
      setBorderWidth1(1);
      setBorderWidth2(3);
      setBorderWidth3(1);
      setType(2);
    } else if (value === '3') {
      setTextColor1(Colors.border_clr);
      setTextColor2(Colors.border_clr);
      setTextColor3(Colors.heading_clr);
      setBorderColor1(Colors.border_clr);
      setBorderColor2(Colors.border_clr);
      setBorderColor3(Colors.app_clr);
      setBorderWidth1(1);
      setBorderWidth2(1);
      setBorderWidth3(3);
      setType(3);
    }
  };

  return (
    <View style={styles.background}>
      <View style={styles.tabBarBg}>
        <TouchableOpacity
          style={[
            styles.tabView,
            {
              borderBottomColor: bordercolor1,
              borderBottomWidth: borderwidth1,
            },
          ]}
          onPress={() => onTabClick('1')}>
          <Text style={[styles.tabTxt, { color: textcolor1 }]}>
            {Messages.short_desc}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabView,
            {
              borderBottomColor: bordercolor2,
              borderBottomWidth: borderwidth2,
            },
          ]}
          onPress={() => onTabClick('2')}>
          <Text style={[styles.tabTxt, { color: textcolor2 }]}>
            {Messages.long_desc}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabView,
            {
              borderBottomColor: bordercolor3,
              borderBottomWidth: borderwidth3,
            },
          ]}
          onPress={() => onTabClick('3')}>
          <Text style={[styles.tabTxt, { color: textcolor3 }]}>
            {Messages.product_info}
          </Text>
        </TouchableOpacity>
      </View>

      {type === 1 && (
        <View style={{ marginTop: 13.2, marginHorizontal: 10 }}>
          <HTMLView value={props.shortdesc} />
        </View>
      )}

      {type === 2 && (
        <View style={{ marginTop: 13.2, marginHorizontal: 10 }}>
          <HTMLView value={props.longdesc} />
        </View>
      )}

      {type === 3 && (
        <View>
          {props.brand !== '' && (
            <>
              <View style={styles.horizontalView}>
                <Text style={[styles.detailsTxt, { flex: 1 }]}>Brand</Text>
                <Text style={[styles.detailsTxt, { flex: 1 }]}>
                  {props.brand}
                </Text>
              </View>

              <View style={styles.horizontalLine} />
            </>
          )}

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>
              Manufacturing Date
            </Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.date}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>Age Group</Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.age}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>Type</Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.type}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>Sku</Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.sku}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>
              Country Of Origin
            </Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>
              {props.country}
            </Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>HSN Code</Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.hsn}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>Color</Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.color}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>Size</Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.size}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>Weight</Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.weight}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>
              Manufacture Email
            </Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.email}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>
              Manufacture Number
            </Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>{props.number}</Text>
          </View>

          <View style={styles.horizontalLine} />

          <View style={styles.horizontalView}>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>
              Manufacture Address
            </Text>
            <Text style={[styles.detailsTxt, { flex: 1 }]}>
              {props.address}
            </Text>
          </View>

          <View style={styles.horizontalLine} />
        </View>
      )}
    </View>
  );
};

export default TabBar;

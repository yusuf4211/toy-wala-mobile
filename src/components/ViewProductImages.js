/* eslint-disable no-shadow */
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/destructuring-assignment */
import { useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Image,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import ImageViewer from 'react-native-image-zoom-viewer';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Colors from '../constants/Colors';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.white_clr,
  },
  bg: {
    padding: 20,
    flex: 1,
  },
  closeImg: {
    alignSelf: 'flex-end',
  },
  imageView: {
    flex: 10,
    backgroundColor: Colors.white_clr,
  },
  menuView: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.border_clr,
    marginRight: 10,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
    borderWidth: 0.5,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const ViewProductImages = (props) => {
  const route = useRoute();
  const { images } = route.params;
  const [index1, setIndex1] = useState(0);

  return (
    <SafeAreaView style={styles.background}>
      <StatusBar
        backgroundColor={Colors.app_clr}
        barStyle="light-content"
        translucent={false}
      />

      <View style={styles.bg}>
        <AntDesign
          size={22}
          color={Colors.onboardingtxt_clr}
          name="close"
          style={styles.closeImg}
          onPress={() => props.navigation.goBack()}
        />

        <View style={styles.imageView}>
          <ImageViewer
            imageUrls={images}
            index={index1}
            enableImageZoom
            saveToLocalByLongPress={false}
            backgroundColor={Colors.white_clr}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ flex: 0.9 }}>
          {images.map((item, index) => (
            <View key={item._id}>
              <TouchableOpacity
                activeOpacity={0.8}
                underlayColor="transparent"
                onPress={() => {
                  setIndex1(index);
                }}>
                <View
                  style={[
                    styles.menuView,
                    {
                      borderColor:
                        index1 === index ? Colors.app_clr : Colors.border_clr,
                    },
                  ]}>
                  <Image source={{ uri: item.url }} style={styles.image} />
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default ViewProductImages;

import React from "react";

import { StyleSheet,Dimensions } from "react-native";
const { width: windowWidth, height: windowHeight } = Dimensions.get('window');

const Styles = StyleSheet.create({
    main:{
        flexDirection: 'row',
        height: 205,
        width: windowWidth ,
        backgroundColor:"orange"
    }
})
export default Styles
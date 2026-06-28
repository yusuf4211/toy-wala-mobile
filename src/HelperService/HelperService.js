import React from "react";
import { Platform,ToastAndroid ,Share,Alert } from "react-native";
 
import Toast from 'react-native-simple-toast'
 




function showToast({ message = '', buttonText = 'Okay', duration = 1000, position = "bottom", style = '' }) {
	if (Platform.OS == 'android') {
		ToastAndroid.show(
			message,
			ToastAndroid.LONG,
			ToastAndroid.BOTTOM,

		);
	}
	else {
		Toast.show({
			text: message,
			buttonText: buttonText,
			duration: duration,
			position: position,
			style: style,
		})
	}
}

const shareUrlLink = async (urlLink,routeScreenName) =>{
	console.log("routeScreenName",routeScreenName)
        let shareLink = ''
	    shareLink = urlLink

	if(shareLink&&shareLink!=''&&shareLink!=undefined){
		try {
		  const result = await Share.share({
             message: `https://www.toyvala.com/${routeScreenName}/${urlLink}`, 
	      });
		  if (result.action === Share.sharedAction) {
			if (result.activityType) {
		  
			} else {
	 
			}
		  } else if (result.action === Share.dismissedAction) {
	 
		  }
		} catch (error) {
		  alert(error.message);
		}
	  }
	  else{
		Alert.alert(
		  '',
		  'Url is not available.'
		);
	  }
	  }
	
 


export const  HelperService = { 
	showToast,shareUrlLink
}

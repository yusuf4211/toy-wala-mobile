/* eslint-disable import/default */
import React, { useEffect, useState } from 'react';
import { AppState, Platform, StatusBar } from 'react-native';
import CodePush from 'react-native-code-push';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import { Immersive } from 'react-native-immersive';
import FullScreen from './src/utils/FullScreen';
import Splash from './src/pages/Splash';
import Onboarding from './src/pages/Onboarding';
import SignIn from './src/pages/authentication/SignIn';
import SignInMobile from './src/pages/authentication/SignInMobile';
import SignUp from './src/pages/authentication/SignUp';
import ForgotPassword from './src/pages/authentication/ForgotPassword';
import VerifyOTP from './src/pages/authentication/VerifyOTP';
import DrawerNavigator from './src/navigation/DrawerNavigator';
import Store from './src/store/Store';
import EnterNumber from './src/pages/authentication/EnterNumber';

const codePushOptions = {
  checkFrequency: CodePush.CheckFrequency.ON_APP_START,
};

const Stack = createStackNavigator();

const App = () => {
  const [appstate] = useState(AppState.currentState);

  const handleAppStateChange = () => {
    if (appstate === 'active') {
      if (Platform.OS === 'android') {
        FullScreen.disable();
        StatusBar.setBarStyle('light-content', false);
        StatusBar.setBackgroundColor('#e56c25', false);
      }
    }
  };

  // listener for Immersive State recover
  const restoreImmersive = () => {
    console.log('Immersive State Changed!');
    // __DEV__ && console.warn('Immersive State Changed!')
    if (Platform.OS === 'android') {
      Immersive.on();
      FullScreen.disable();
      StatusBar.setBarStyle('light-content', false);
      StatusBar.setBackgroundColor('#e56c25', false);
    }
  };

  useEffect(() => {
    AppState.addEventListener('change', handleAppStateChange);
    if (Platform.OS === 'android') {
      Immersive.addImmersiveListener(restoreImmersive);
    }
    return () => {
      AppState.removeEventListener('change', handleAppStateChange);
      if (Platform.OS === 'android') {
        Immersive.removeImmersiveListener(restoreImmersive);
      }
    };
  }, []);

  CodePush.sync({
    updateDialog: true,
    installMode: CodePush.InstallMode.IMMEDIATE,
  });

  return (
    <Provider store={Store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="SplashScreen" headerMode="none">
          <Stack.Screen name="SplashScreen" component={Splash} />
          <Stack.Screen name="OnboardingScreen" component={Onboarding} />
          <Stack.Screen name="SignInScreen" component={SignIn} />
          <Stack.Screen name="SignInMobileScreen" component={SignInMobile} />
          <Stack.Screen name="SignUpScreen" component={SignUp} />
          <Stack.Screen
            name="ForgotPasswordScreen"
            component={ForgotPassword}
          />
          <Stack.Screen name="VerifyOTPScreen" component={VerifyOTP} />
          <Stack.Screen name="EnterNumberScreen" component={EnterNumber} />
          <Stack.Screen
            name="DrawerNavigatorScreen"
            component={DrawerNavigator}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default CodePush(codePushOptions)(App);

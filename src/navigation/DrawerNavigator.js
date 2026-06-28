/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import DrawerContent from './DrawerContent';
import StackNavigator from './StackNavigator';

const Drawer = createDrawerNavigator();

const useInitialRender = () => {
  const [isInitialRender, setIsInitialRender] = useState(false);

  if (!isInitialRender) {
    setTimeout(() => setIsInitialRender(true), 1);
    return true;
  }
  return false;
};

const DrawerNavigator = () => {
  const isInitialRender = useInitialRender();

  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      initialRouteName="StackNavigator"
      openByDefault={false}
      drawerStyle={{ width: isInitialRender ? null : '70%' }}>
      <Drawer.Screen name="StackNavigator" component={StackNavigator} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

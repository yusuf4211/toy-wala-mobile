import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Dashboard from '../pages/Dashboard';
import MyAccount from '../pages/drawerpages/MyAccount';
import MyAddresses from '../pages/drawerpages/MyAddresses';
import MyWishlist from '../pages/drawerpages/MyWishlist';
import CategoryListing from '../pages/CategoryListing';
import NewAddress from '../pages/NewAddress';
import ResetPassword from '../pages/authentication/ResetPassword';
import ProductDetails from '../pages/ProductDetails';
import MyOrders from '../pages/drawerpages/MyOrders';
import ContactUs from '../pages/drawerpages/ContactUs';
import EditAccount from '../pages/EditAccount';
import Checkout from '../pages/Checkout';
import EditNumber from '../pages/authentication/EditNumber';
import OrderDetails from '../pages/OrderDetails';
import RateReview from '../pages/RateReview';
import BuyNowCheckout from '../pages/BuyNowCheckout';
import ReorderCheckout from '../pages/ReorderCheckout';
import MyCart from '../pages/drawerpages/MyCart';
import OnlinePayment from '../pages/OnlinePayment';
import ContactUsForm from '../pages/ContactUsForm';
import ViewProductImages from '../components/ViewProductImages';

const Stack = createStackNavigator();

const StackNavigator = () => (
  <Stack.Navigator initialRouteName="DashboardScreen" headerMode="none">
    <Stack.Screen name="DashboardScreen" component={Dashboard} />
    <Stack.Screen name="MyAccountScreen" component={MyAccount} />
    <Stack.Screen name="MyAddressesScreen" component={MyAddresses} />
    <Stack.Screen name="MyWishlistScreen" component={MyWishlist} />
    <Stack.Screen name="MyCartScreen" component={MyCart} />
    <Stack.Screen name="CategoryListingScreen" component={CategoryListing} />
    <Stack.Screen name="ProductDetailsScreen" component={ProductDetails} />
    <Stack.Screen name="MyOrdersScreen" component={MyOrders} />
    <Stack.Screen name="NewAddressScreen" component={NewAddress} />
    <Stack.Screen name="OrderDetailsScreen" component={OrderDetails} />
    <Stack.Screen name="ResetPasswordScreen" component={ResetPassword} />
    <Stack.Screen name="ContactUsScreen" component={ContactUs} />
    <Stack.Screen name="EditAccountScreen" component={EditAccount} />
    <Stack.Screen name="CheckoutScreen" component={Checkout} />
    <Stack.Screen name="EditNumberScreen" component={EditNumber} />
    <Stack.Screen name="RateReviewScreen" component={RateReview} />
    <Stack.Screen name="BuyNowCheckoutScreen" component={BuyNowCheckout} />
    <Stack.Screen name="ReorderCheckoutScreen" component={ReorderCheckout} />
    <Stack.Screen name="OnlinePaymentScreen" component={OnlinePayment} />
    <Stack.Screen name="ContactUsFormScreen" component={ContactUsForm} />
    <Stack.Screen
      name="ViewProductImagesScreen"
      component={ViewProductImages}
    />
  </Stack.Navigator>
);

export default StackNavigator;

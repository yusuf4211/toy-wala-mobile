/* eslint-disable no-underscore-dangle */
/* eslint-disable global-require */
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Modal, View, Alert, SafeAreaView } from 'react-native';
import WebView from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';
import { loadLogoutData } from '../actions/LogoutActions';
import { loadProfileData } from '../actions/ProfileActions';
import { BASE_URL, PAYMENT_URL } from '../api/ApiConstants';
import Messages from '../constants/Messages';

const OnlinePayment = (props) => {
  const [paymentModal, setPaymentModal] = useState(false);
  const [userId, setUserId] = useState('');
  const [amount, setAmount] = useState('');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();
  const { PROFILEDATA, CODE401DATA } = useSelector((state) => state);

  async function getinitialData() {
    dispatch(loadProfileData());

    const totAmount = await AsyncStorage.getItem('tot_amount');
    setAmount(totAmount);
  }

  useEffect(() => {
    getinitialData();
  }, []);

  useEffect(() => {
    if (CODE401DATA !== 0) {
      dispatch(loadLogoutData(props.navigation, 'error'));
    }
  }, [CODE401DATA]);

  useEffect(() => {
    if (PROFILEDATA !== '') {
      if (PROFILEDATA.success) {
        setPaymentModal(true);
        setUserId(PROFILEDATA.data.user._id);
        setNumber(PROFILEDATA.data.user.mobile);
        setEmail(PROFILEDATA.data.user.userEmail);
      } else {
        setPaymentModal(false);
        setUserId('');
        setNumber('');
        setEmail('');
      }
    } else {
      setPaymentModal(false);
      setUserId('');
      setNumber('');
      setEmail('');
    }
  }, [PROFILEDATA]);

  const handleResponse = async (data) => {
    // console.log(`paytm response : ${JSON.stringify(data)}`);

    if (data.title === 'true') {
      // handle successfull payment here
      setPaymentModal(false);
      AsyncStorage.setItem('paymentstatus', data.title);
      setTimeout(() => {
        Alert.alert(
          '',
          Messages.alert_texts.success_pay,
          [
            {
              text: 'OK',
              onPress: () => {
                props.navigation.goBack();
              },
            },
          ],
          { cancelable: false }
        );
      }, 500);
    } else if (data.title === 'false') {
      // handle failed payment here
      setPaymentModal(false);
      AsyncStorage.setItem('paymentstatus', data.title);
      setTimeout(() => {
        Alert.alert(
          '',
          Messages.alert_texts.failure_pay,
          [
            {
              text: 'OK',
              onPress: () => {
                props.navigation.goBack();
              },
            },
          ],
          { cancelable: false }
        );
      }, 500);
    }
  };

  return (
    <>
      <Modal
        visible={paymentModal}
        transparent
        onRequestClose={() => console.log('cancel pressed')}>
        <SafeAreaView style={{ flex: 1 }}>
          {console.log(
            'online payment url=-=-=-> ',
            BASE_URL.concat(PAYMENT_URL)
              .concat('?objectId=')
              .concat(userId)
              .concat('&amount=')
              .concat(amount)
              .concat('&mobile=')
              .concat(number)
              .concat('&email=')
              .concat(email)
          )}
          <WebView
            source={{
              uri: BASE_URL.concat(PAYMENT_URL)
                .concat('?objectId=')
                .concat(userId)
                .concat('&amount=')
                .concat(amount)
                .concat('&mobile=')
                .concat(number)
                .concat('&email=')
                .concat(email),
            }}
            onNavigationStateChange={(data) => handleResponse(data)}
            style={{ flex: 1 }}
          />
        </SafeAreaView>
      </Modal>
    </>
  );
};

export default OnlinePayment;

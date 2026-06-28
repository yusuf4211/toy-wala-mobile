import { Alert } from 'react-native';
import { CONTACT_US_URL } from '../api/ApiConstants';
import Axios from '../api/Axios';
import { CONTACTUS } from '../constants/Constants';
import Messages from '../constants/Messages';
import loaderData from './LoaderActions';

export function contactusData(data) {
  return {
    type: CONTACTUS,
    contactusData: data,
  };
}

export function loadcontactUsData(name, email, number, message, reason, props) {
  return async (dispatch) => {
    dispatch(loaderData(true));
    dispatch(contactusData(''));
    try {
      const obj = {
        html: `
        <h3 style=>Name: ${name}</h3><br/>
        <h3 style=>Email: ${email}</h3><br/>
        <h3 style=>Mobile Number: ${number}</h3><br/>
        <h3 style=>Reason: ${reason}</h3><br/>
        <h3 style=>Enquiry For: ${message}</h3><br/>
        <h4 style=>Cheers!</h4>
        <h4 style=>Toyvala Team</h4>
        `,
      };
      Axios.post(CONTACT_US_URL, obj)
        .then((response) => {
          dispatch(loaderData(false));
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(contactusData(res));
            setTimeout(() => {
              Alert.alert(
                Messages.alert_texts.contact_us,
                Messages.alert_texts.contact_us1,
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
          } else {
            dispatch(contactusData({}));
            console.log(res.message);
          }
        })
        .catch((error) => {
          dispatch(loaderData(false));
          console.log(error);
        })
        .then(() => {
          console.log('-----contact us always executes');
        });
    } catch (e) {
      dispatch(loaderData(false));
      console.log(e);
    }
  };
}

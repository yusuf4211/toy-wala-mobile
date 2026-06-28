import {StyleSheet,Dimensions} from 'react-native'
import Colors from '../../constants/Colors';
const { width: windowWidth, height: windowHeight } = Dimensions.get('window');
const styles = StyleSheet.create({
     
  backgroundImageView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
  
  },
   bgViewImage: {
    backgroundColor: Colors.white_clr,
    borderRadius: 10,
    height:  windowHeight-180,
    width:  '85%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf:"center"
  },
  bgViewImageInLiteBox: {
 
    borderRadius: 10,
    height:  windowHeight-180,
    width:  '100%',
 
 
    alignSelf:"center"
  },
  imgViewModal:
  {
    height: 30, width:  '85%' ,alignItems:"flex-end",justifyContent:"flex-end",alignSelf:"center"
  }
  
})
export default styles
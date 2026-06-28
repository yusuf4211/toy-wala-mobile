import React from "react"
import {View,Modal,StatusBar,Dimensions} from 'react-native'
import ImageViewer from "react-native-image-zoom-viewer"
const { width: windowWidth, height: windowHeight } = Dimensions.get('window');
import Colors from '../../constants/Colors';
import  Icon from "react-native-vector-icons/AntDesign";
import styles from "./ImageLiteViewerStyle";
 
const ImageLiteViewer = ({ closeModal = { }, visibleModal = false, data = [] }) =>(
    <Modal transparent  animationType="fade" visible={visibleModal } onRequestClose={closeModal}>
         <StatusBar backgroundColor={Colors.app_clr}  barStyle="light-content" translucent={false}/>
         <View style={styles.backgroundImageView}>
           <View style={{ ...styles.imgViewModal }}>
             <Icon name='close' size={30} color="white" style={{fontWeight:"bold"}} onPress={closeModal}/>
           </View>
           <View style={styles.bgViewImage}>
                <ImageViewer
                imageUrls={data}
                style={styles.bgViewImageInLiteBox}
                visible={visibleModal}
                transparent={visibleModal}
                />
           </View>
         </View>
     </Modal>
)
export default ImageLiteViewer
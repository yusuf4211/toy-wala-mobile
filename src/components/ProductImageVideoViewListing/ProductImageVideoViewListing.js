import React,{useState,useEffect,useCallback,useRef} from "react"
import { View ,Image, FlatList, Dimensions, TouchableOpacity , StyleSheet, TouchableWithoutFeedback,Modal,StatusBar,Linking} from "react-native"
import Styles from "./ProductImageVideoViewListingStyle"
import {ImageGallery }from "@georstat/react-native-image-gallery";
import { WebView } from 'react-native-webview';
import  ImageViewer  from 'react-native-image-zoom-viewer';
import { combineReducers } from "redux";
const { width: windowWidth, height: windowHeight } = Dimensions.get('window');
import Colors from '../../constants/Colors';
import  Icon from "react-native-vector-icons/AntDesign";
import ImageLiteViewer from "../ImageLiteViewer/ImageLiteViewer";
 
const ProductImageVideoViewListing = ({product, youtube,thumbnail,productVarient}) =>{
  
     let slideNode = []
     let node = []
     let node1 = []
     let card = []
     let  filterData = []
     const [showData, setShow] = useState([]);
     const [data, setdata] = useState([]);
     const [indexShow, setIndex] = useState('');
     const [showDefaultUrl, setDefaultUrl] = useState('');
     const [showFullView, setShowFullView] = useState(false);
     const [showFullImage, setShowFullImage] = useState([]);
     const [visible, setIsVisible] = useState(false);
     setDefaultUrl

     const _showRenderImage = ({item}) =>{
       return (
             <Image  source={{uri:item.original}}  style={{  width: 250,  height: 250,  }}  resizeMode={'contain'} / >
         )
     }

  
     const _showRenderVideo = ({item}) => {
       return(
            <WebView source={{uri:item.embedUrl}}  style={{ width: 250, height: 250, }}  / >
       )
     }
     
  


     useEffect(() => {

 
        if (product !== undefined) {
 
          if (product.length === 1) {
 
     
            if (youtube !== "" && youtube !== null) {
              setdata([
                {
                  original: product[0].url,
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  thumbnail:
                    // "http://img.youtube.com/vi/" +
                    // youtube.split("https://www.youtube.com/embed/")[1] +
                    // "/hqdefault.jpg"
                    thumbnail[0]?.url,
                  original:
                    "http://img.youtube.com/vi/" +
                    youtube.split("https://www.youtube.com/embed/")[1] +
                    "/hqdefault.jpg",
                  embedUrl: youtube,
                  description: "",
               renderItem: _showRenderVideo,
                type:"video",
                
                },
              ]);
            } else {
              setdata([
                {
                  original: product[0].url,
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            }
          }
          if (product.length === 2) {
            if (youtube !== "" && youtube !== null) {
              setdata([
                {
                  original: product[0].url,
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  thumbnail:
                    // "http://img.youtube.com/vi/" +
                    // youtube.split("https://www.youtube.com/embed/")[1] +
                    // "/hqdefault.jpg"
                    thumbnail[0]?.url,
                  original:
                    "http://img.youtube.com/vi/" +
                    youtube.split("https://www.youtube.com/embed/")[1] +
                    "/hqdefault.jpg",
                  embedUrl: youtube,
                  description: "",
                  renderItem: _showRenderVideo,
                  type:"video",
                  
                },
                {
                  original: product[1].url,
    
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            } else {
              setdata([
                {
                  original: product[0].url,
    
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[1].url,
    
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            }
          }
          if (product.length === 3) {
            if (youtube !== "" && youtube !== null) {
              setdata([
                {
                  original: product[0].url,
    
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                   thumbnail:
                    // "http://img.youtube.com/vi/" +
                    // youtube.split("https://www.youtube.com/embed/")[1] +
                    // "/hqdefault.jpg",
                    //  "https:www.iconpacks.net/icons/2/free-youtube-logo-icon-2431-thumb.png",
                    thumbnail[0]?.url,
                    
                  original:
                    "http://img.youtube.com/vi/" +
                    youtube.split("https://www.youtube.com/embed/")[1] +
                    "/hqdefault.jpg",
                  embedUrl: youtube,
                  
                  description: "",
                  renderItem: _showRenderVideo,
                type:"video",
                
                },
               
                {
                  original: product[1].url,
    
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[2].url,
    
                  thumbnail: product[2].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            } else {
              setdata([
                {
                  original: product[0].url,
    
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[1].url,
    
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio", 
                  
                },
                {
                  original: product[2].url,
    
                  thumbnail: product[2].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            }
          }
          if (product.length === 4) {
            if (youtube !== "" && youtube !== null) {
              setdata([
                {
                  original: product[0].url,
    
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  

                },
                {
                  thumbnail:
                    // "http://img.youtube.com/vi/" +
                    // youtube.split("https://www.youtube.com/embed/")[1] +
                    // "/hqdefault.jpg"
                    thumbnail[0]?.url,
                  original:
                    "http://img.youtube.com/vi/" +
                    youtube.split("https://www.youtube.com/embed/")[1] +
                    "/hqdefault.jpg",
                  embedUrl: youtube,
                  description: "",
               renderItem: _showRenderVideo,
                type:"video",
                
                },
                {
                  original: product[1].url,
    
                  thumbnail: product[1].url,
                   renderItem: _showRenderImage,
                   type:"audio",
                   
                },
                {
                  original: product[2].url,
                  thumbnail: product[2].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                   original: product[3].url,
                   thumbnail: product[3].url,
                   renderItem: _showRenderImage,
                   type:"audio",
                   
                },
              ]);
            } else {
              setdata([
                {
                  original: product[0].url,
    
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[1].url,
    
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[2].url,
    
                  thumbnail: product[2].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[3].url,
    
                  thumbnail: product[3].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            }
          }
          if (product.length === 5) {
            if (youtube !== "" && youtube !== null) {
              setdata([
                {
                  original: product[0].url,
    
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  thumbnail:
                    // "http://img.youtube.com/vi/" +
                    // youtube.split("https://www.youtube.com/embed/")[1] +
                    // "/hqdefault.jpg"
                    thumbnail[0]?.url,
                  original:
                    "http://img.youtube.com/vi/" +
                    youtube.split("https://www.youtube.com/embed/")[1] +
                    "/hqdefault.jpg",
                  embedUrl: youtube,
                  description: "",
               renderItem: _showRenderVideo,
                type:"video",
                
                },
                {
                  original: product[1].url,
    
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[2].url,
    
                  thumbnail: product[2].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[3].url,
    
                  thumbnail: product[3].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[4].url,
    
                  thumbnail: product[4].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            } else {
              setdata([
                {
                  original: product[0].url,
    
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[1].url,
    
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[2].url,
    
                  thumbnail: product[2].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[3].url,
    
                  thumbnail: product[3].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[4].url,
    
                  thumbnail: product[4].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            }
          }
          if (product.length === 6) {
            if (youtube !== "" && youtube !== null) {
              setdata([
                {
                  original: product[0].url,
    
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  thumbnail:
                    // "http://img.youtube.com/vi/" +
                    // youtube.split("https://www.youtube.com/embed/")[1] +
                    // "/hqdefault.jpg"
                    thumbnail[0]?.url,
                  original:
                    "http://img.youtube.com/vi/" +
                    youtube.split("https://www.youtube.com/embed/")[1] +
                    "/hqdefault.jpg",
                  embedUrl: youtube,
                  description: "",
                  ////renderItem: _renderVideo,
                  type:"video",
                  
                },
                {
                  original: product[1].url,
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[2].url,
                  thumbnail: product[2].url,
                   renderItem: _showRenderImage,
                   type:"audio",
                   
                },
                {
                  original: product[3].url,
                  thumbnail: product[3].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[4].url,
                  thumbnail: product[4].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            } else {
              setdata([
                {
                  original: product[0].url,
                  thumbnail: product[0].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[1].url,
                  thumbnail: product[1].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[2].url,
                  thumbnail: product[2].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[3].url,
                  thumbnail: product[3].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
                {
                  original: product[4].url,
                  thumbnail: product[4].url,
                  renderItem: _showRenderImage,
                  type:"audio",
                  
                },
              ]);
            }
          }
    
    
          setShow(true);
        }
    
        // setShow(true)
      }, [product, youtube]);
 
 
    useEffect(()=>{
        showProductCard()
        if(data&&data.length){
             let check = data[0]
             check= check.original
             setDefaultUrl(check)
         }  
     })
 const showImageInFullMode = (params) =>{
       setShowFullView(true)
       setShowFullImage([{url:params}])
     
      
 }

   
    const showProductCard = () =>{

     let params = indexShow
        if(params.type == 'audio'){
            return(<TouchableWithoutFeedback onPress={()=>showImageInFullMode(params.original)}>
                    <View style={styles.slide}>
                       <Image  source={{uri:params.original}} style={styles.slideImage} resizeMode={'contain'}  />
                     </View>
                    </TouchableWithoutFeedback>
            
            )
         }

         else {

           if(params.type=='video'){
  
             return(
               <View style={styles.slideWebView}>
                 <WebView  style={{...styles.slideImageWebView}} source={{uri:params.embedUrl}} res/>
               </View>
             )
           }
         }

     } 
 
  

    const changeSliderCall=(item)=>{
      setIndex(item)
    }


    const viewDefaultZoomImage=()=>{
       let check 
       if(data&&data.length){
        check = data[0]
        check= check.original
        setShowFullImage([{url:`${check}`}])
        setShowFullView(true)
 
       }
    }

    const slider1=(item )=>{
       return(
           <TouchableOpacity onPress={()=> {changeSliderCall(item),showProductCard()}} style={{ width: 85, height: 60, justifyContent:"center",alignItems:"center" ,marginLeft:5,marginRight:5,  }}>
               <View style={{ width: 85, height: 50,  }}>
                  <Image  source={{uri:item.original}} style={{ width: 85, height: 60,  }}  resizeMode={'stretch'}/>
               </View>
           </TouchableOpacity>
       )
    }

   filterData =data&&data.length?data.filter(item=>item.embedUrl!=' ' ||item.embedUrl!='' ||item.embedUrl!=undefined || item.original!=''||item.original!=undefined||item.thumbnail!=undefined):[]
 
    node = (
       <FlatList  data={filterData} renderItem={({item, })=>slider1(item,)} horizontal={true} showsVerticalScrollIndicator={false}  showsHorizontalScrollIndicator={false}/>
    )
   console.log("product----->",product)
   

   Linking.getInitialURL().then((url) => {
        console.log("getInitialURL--------->",url)
        if (url) {
          console.log('Initial url is: ' + url);
        }
      }).catch(err => console.error('An error occurred', err));
    return(
      <>
      <View style={{width: windowWidth, height: 270}} >
        <View style={styles.carousel}>
         {
         showProductCard()
         ?
         showProductCard()
         :
 
                <TouchableWithoutFeedback onPress={()=>viewDefaultZoomImage()} style={ styles.slide}>
                 <Image  source={{uri:`${showDefaultUrl}`}} style={styles.slideImage} resizeMode={'contain'}/>  
                </TouchableWithoutFeedback>
     
          }
          </View>
         <View style={{width: windowWidth-20, height: 65,alignSelf:"center", marginTop:45,alignItems:"center" ,justifyContent:"center"}} >
           {node}
         </View>
      </View>
 
     {
       <ImageLiteViewer 
       closeModal={()=>{setShowFullView(false)}} 
       visibleModal= {showFullView}   
       data={showFullImage}
       />
         
     }
     
      </>
    )
    
}


 

 export default ProductImageVideoViewListing





 


 const styles = StyleSheet.create({
   slideWebView: {
    height: 240,
    width: windowWidth,
    justifyContent: 'center',
    alignItems: 'center', 
    marginTop:0, 
 
 
  },
  slide: {
    height: 250,
    width: windowWidth,
    justifyContent: 'center',
    alignItems: 'center', 
    marginTop:-20, 
 
 
  },
  slideImage: {
    width:windowWidth-10,
    height: '100%',
 
 
 
  },
  slideImageWebView: {
    width:windowWidth-10,
    height: '97%',
 
 
 
  },
  pagination: {
    position: 'absolute',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop: 5
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 2
  },
  paginationDotActive: {
    opacity: 0.9,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.app_clr,
    marginRight: 5,
    marginLeft: 5
  },
  paginationDotInactive: {
    backgroundColor: Colors.searchborder_clr,
    opacity: 0.4,
    marginLeft: 5,
    marginRight: 5,
    width: 6,
    height: 6,
    borderRadius: 3
  },
  carousel: {
    flexDirection: 'row',
    height: 205,
    width: windowWidth
  },
  dotView: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  }
,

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
  
});










































 
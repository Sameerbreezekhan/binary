


import { getUserId } from "../../Utils/MasterFunctions";
import React, {useRef, useEffect } from "react";
import { View, Image, Text, ImageBackground, Animated } from 'react-native';

import { Colors } from "../../helpers";
import Images from '../../Utils/Images';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'


var userId = ''

const orEmptyString = (str) => {
  if (str === '' || str === undefined || str === null) {
    return true
  } else {
    return false
  }
}
const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    getUserIDFun()
    getvalu()
  }, [])

  const getUserIDFun = async () => {
    userId = await getUserId()
  }


  const getvalu = async () => {
    var id = "1"

    setTimeout(() => {
   
       
       navigation.replace('home', { id: id });
   

    }, 1000)

  }

  const translateY = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    Animated.timing(
      translateY,
      {
        toValue: 0,
        duration: 1000, // Adjust duration as needed
        useNativeDriver: true,
      }
    ).start();
  }, []);
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.white }}>
 
      <Animated.Image
        source={Images.Splash}
        style={{
          height: hp('20%'),
          width: wp('40%'),
          resizeMode: 'contain',
          transform: [{ translateY }] 
        }}
      />
 
  </View>

  )
}
export default SplashScreen;

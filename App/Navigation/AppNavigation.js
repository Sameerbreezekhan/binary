import React, { useEffect, useState, useRef } from "react";

import { View, Text, TextInput, Image, TouchableOpacity } from 'react-native';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';



import Splash from "../Container/Screens/splash_screen";

import Home from "../Container/Screens/home";






import Product_Detail from "../Container/Screens/product_detail";



import Cart from "../Container/Screens/cart";

import CheckOut from "../Container/Screens/checkout";






const MainStack = createNativeStackNavigator();
const HomeTabStack = createNativeStackNavigator();






const AppNavigation = ({ navigation, route }) => {

    return (
        <NavigationContainer>
            <MainStack.Navigator initialRouteName="splash_screen">
                <MainStack.Screen name="splash_screen" component={Splash} options={{ headerShown: false }} />
                <MainStack.Screen name="home" component={HomeTab} options={{ headerShown: false }} />

            </MainStack.Navigator>
        </NavigationContainer>
    );
};



const HomeTab = () => {
    return (
        <HomeTabStack.Navigator initialRouteName="home">
            <HomeTabStack.Screen name="home" component={Home} options={{ headerShown: false }} />

            <HomeTabStack.Screen name="product_detail" component={Product_Detail} options={{ headerShown: false }} />
            <HomeTabStack.Screen name="cart" component={Cart} options={{ headerShown: false }} />
            <HomeTabStack.Screen name="checkout" component={CheckOut} options={{ headerShown: false }} />

        </HomeTabStack.Navigator>
    )
};










export default AppNavigation;
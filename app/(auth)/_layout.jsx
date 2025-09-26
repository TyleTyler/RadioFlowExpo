import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { useFonts } from 'expo-font';

const RootLayout = () => {
    const [fontsLoaded] = useFonts({
    'IBMPlexSans': require('../../assets/fonts/IBMPlexSans.ttf'),
  });

  if (!fontsLoaded) {
    // Prevent rendering until the font is loaded
    return null; 
  }

  return (
    <Stack screenOptions={{headerShown: false}}/>
  )
}

export default RootLayout

const styles = StyleSheet.create({})
import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import Colors from "../constants/colors"
import { useSafeAreaInsets } from 'react-native-safe-area-context'


const HorizontalRule = ({style, width = 20, ...props}) => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.dark

  return (
      <View style={[{
          backgroundColor: theme.horizontalRule
      }, style]} height={1} width={width} {...props}/>
  )
}

export default HorizontalRule

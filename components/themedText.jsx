import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import Colors from "../constants/colors"

const ThemedText = ({style, buttonText = false, ...props}) => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.dark

    if(buttonText){
      return(
         <Text style={[{
        color: theme.buttonText,
    }, style]} {...props}/>
      )
    }
  return (
    <Text style={[{
        color: theme.text
    }, style]} {...props}/>
  )
}

export default ThemedText

import { StyleSheet, Text, useColorScheme, View, TextInput } from 'react-native'
import React from 'react'
import Colors from "../constants/colors"

const ThemedInput = ({style, ...props}) => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.dark
    console.log(theme)
  return (
    <TextInput style={[{
        color: theme.text,
        backgroundColor: theme.textField,
        borderWidth: 1, 
        borderColor:  theme.textBorder, 
        borderStyle: 'solid', 
        borderRadius: 10
    }, style]} {...props} />
  )
}

export default ThemedInput

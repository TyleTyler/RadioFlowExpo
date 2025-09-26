import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import colors from '../constants/colors'

const ThemedCard = ({style, ...props}) => {
    const scheme = useColorScheme()
    const theme = colors[scheme] ?? colors.dark
    
  return (
    <View style={[{
        backgroundColor: theme.card,
        width: '100%'
    } , style]} {...props}/>

  )
}

export default ThemedCard

const styles = StyleSheet.create({})
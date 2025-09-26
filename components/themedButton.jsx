import { Pressable, useColorScheme } from 'react-native'
import React from 'react'
import Colors from "../constants/colors"

const ThemedButton = ({ style, googleButton = false, ...props}) => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.dark

  if(googleButton){   
    return (
      <Pressable
        style={(state) => {
          const baseStyle = { backgroundColor: theme.googleSignInButton }
          if (typeof style === "function") {
            return [baseStyle, style(state)]
          }
          return [baseStyle, style]
        }}
        {...props}
      />
    )
  }

  return (
    <Pressable
      style={(state) => {
        const baseStyle = { backgroundColor: theme.buttonBackground }
        if (typeof style === "function") {
          return [baseStyle, style(state)]
        }
        return [baseStyle, style]
      }}
      {...props}
    />
  )
}

export default ThemedButton

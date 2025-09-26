import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React, { useState } from 'react'
import ThemedView from '../../components/themedView'
import ThemedText from '../../components/themedText'
import ThemedInput from '../../components/themedInput'
import ThemedButton from '../../components/themedButton'
import Spacer from "../../components/Spacer"
import colors from '../../constants/colors'
import { Link } from 'expo-router'
import HorizontalRule from '../../components/horizontalRule'
const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const colorScheme = useColorScheme()
  const theme = colors[colorScheme] ?? colors.dark
  return (
    <ThemedView safe={true} style={styles.container}>
      <ThemedText style={styles.titleText}>Radio Flow</ThemedText>
        <Spacer height={20}/>
      <HorizontalRule width={200}/>
        <Spacer height={10}/>
      <ThemedText style={styles.subTitle}>Login</ThemedText>
        <Spacer height={20}/>
      <View style={{gap: 20, textAlign: 'center', alignItems: 'center'}}>
        <ThemedInput placeholder="Username or Email" value={username} onChange={setUsername} style={styles.input}/>
        <ThemedInput placeholder="Password" type="pas" style={styles.input}/>
        <ThemedButton style={({pressed}) => [{borderRadius: 10, paddingVertical: 10, width: 200, alignItems: 'center'}, pressed && {opacity : 0.8}]}>
          <ThemedText buttonText={true}>
            Login
          </ThemedText>
        </ThemedButton>
      <Spacer height={30} />
      <View style={{width: 350, flexDirection: 'row', justifyContent: 'center', gap: 30, alignItems: 'center'}}>
        <HorizontalRule width={70}/>
        <ThemedText style={{fontSize: 20}}>
            OR
        </ThemedText>
        <HorizontalRule width={70}/>
      </View>
      <ThemedButton  style={({pressed}) => [{borderRadius: 10, paddingVertical: 10, width: 200, alignItems: 'center'}, pressed && {opacity : 0.8}]} googleButton={true}>
        <ThemedText style={theme.googleSignInText}>
            Login with Google
        </ThemedText>
      </ThemedButton>
      <Spacer height={200}/>
        <Link style={[styles.link, {
          textAlign: 'center'
        }]}  href="/signup"> Don't have an Account?</Link>
      </View>
    </ThemedView>
  )
}

export default Login

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    titleText :{
        fontFamily: 'IBMPlexSans',
        fontSize: 56,
        fontWeight: '900',
        fontStyle: 'italic'
    },
    subTitle:{
        fontFamily: 'IBMPlexSans',
        fontSize: 25,
        fontWeight: '900',
        fontStyle: 'italic'
    },
    link:{
      color: 'gray',
      textDecorationStyle: 'solid',
      textDecorationLine: 'underline'
    },
      input:{
      height: "fit-content", 
      width: 200 , 
      textAlign: 'left', 
      paddingHorizontal: 30, 
      paddingVertical: 10, 
    }
})
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemedView from '../../components/themedView'

const Index = () => {
  return (
    <ThemedView safe={true} style={styles.container}>

    </ThemedView>
  )
}

export default Index

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  }
})
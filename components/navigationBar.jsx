import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import colors from '../constants/colors'
import ThemedText from './themedText'
import ThemedView from './themedView'
import { useSafeAreaInsets } from 'react-native-safe-area-context'


const NavigationBar = () => {
    const colorScheme = useColorScheme()
    const theme = colors[colorScheme] ?? colors.dark
    const insets = useSafeAreaInsets()
  return (
        <View
        style={{
            width: "100%",
            height: 115,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between", // or "center"
            paddingHorizontal: 30,
            paddingBottom: 10,
            paddingTop: insets.top,
            backgroundColor: theme.navigationBar,
        }}
        >
            <ThemedText style={styles.titleText}>Radio Flow</ThemedText>
        </View>
    )
}

export default NavigationBar

const styles = StyleSheet.create({
  titleText :{
        fontSize: 24,
        fontWeight: 'bold',
        fontStyle: 'italic'
    }
})
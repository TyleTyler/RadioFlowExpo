import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Slot, Tabs } from 'expo-router'
import NavigationBar from '../../components/navigationBar'
import colors from '../../constants/colors'
import { LinearGradient } from "expo-linear-gradient"
import {Ionicons} from '@expo/vector-icons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';


const IndexLayout = () => {
      const colorScheme = useColorScheme()
      const theme = colors[colorScheme] ?? colors.dark
  return (
    // <View style={{flex: 1}}>
    //     <NavigationBar/>
    //     <Slot/>
    // </View>
      <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "transparent", // let gradient show through
          position: "absolute",
          paddingTop :10 ,
          borderTopWidth: 0, // remove white line
          elevation: 0, // remove shadow on Android
        },
        tabBarActiveTintColor: theme.tabBarActiveTint,
        tabBarInactiveTintColor: theme.tabBarInactiveTint,
        tabBarBackground: () => (
          <LinearGradient
            colors={['transparent', theme.background, theme.navigationBar]} // fade upward
            locations={[0, 0.3, 1]}
            style={{ flex: 1 }}
          />
        ),
      }}
      >
        <Tabs.Screen name='index'
          options={{
            title:"Home",
            tabBarIcon: ({focused})=>(
              <Ionicons
                size={24}
                name="home"
                color={focused ? theme.tabBarActiveTint : theme.tabBarInactiveTint}
              />
            )}}
        />
        <Tabs.Screen name='create'
          options={{
            title:'Create',
             tabBarIcon: ({focused})=>(
              <Ionicons
                size={24}
                name="add"
                color={focused ? theme.tabBarActiveTint : theme.tabBarInactiveTint}
              />)
          }}
        />
        <Tabs.Screen name='explore'
          options={{
            title:'Explore',
             tabBarIcon: ({focused})=>(
              <MaterialIcons
                size={24}
                name="library-music"
                color={focused ? theme.tabBarActiveTint : theme.tabBarInactiveTint}
              />)
          }}
        />
        <Tabs.Screen name='profile'
          options={{
            title:"Profile"
          }}
        />
        <Tabs.Screen name='saved'
          options={{
            title:"Saved",
            tabBarIcon: ({focused})=>(
              <Entypo
                size={24}
                name="bookmark"
                color={focused ? theme.tabBarActiveTint : theme.tabBarInactiveTint}
              />)
          }}
        />
      </Tabs>
  )
}

export default IndexLayout

const styles = StyleSheet.create({})
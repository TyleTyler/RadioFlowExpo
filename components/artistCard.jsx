import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import undefinedProfile from '../assets/blankProfile.jpg'
import ThemedText from './themedText'
import ThemedCard from "./themedCard"

const ArtistCard = ({artistName, artistGenres, artistPicture = undefinedProfile}) => {
    console.log(artistGenres)
  return (
    <ThemedCard style={{flexDirection: 'row', height: 80, borderRadius: 10 }}>
        <Image source={artistPicture} style={{height: '100%', width: '25%', borderTopLeftRadius: 10, borderBottomLeftRadius: 10}} />
        <View style={{padding:8}}>
            <ThemedText style={{ fontWeight: 'bold', fontSize: 15}} >
                {artistName}
            </ThemedText>
            <Text style={{color: '#626262', font: 'bold', marginTop: 2}}>
                Associated Genres:
            </Text>
            <View style={{fontWeight: 'bold', fontSize: 15, flexDirection: 'row'}} >
                <ThemedText>
                   [ {artistGenres.join(", ")} ]
                </ThemedText>
            </View>
        </View>
    </ThemedCard>
  )
}

export default ArtistCard

const styles = StyleSheet.create({
    card:{

    }
})
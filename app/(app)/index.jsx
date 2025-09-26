import { StyleSheet, Text, View, Image, ScrollView } from 'react-native'
import React from 'react'
import ThemedView from '../../components/themedView'
import undefinedProfile from "../../assets/blankProfile.jpg"
import ThemedText from '../../components/themedText'
import Spacer from "../../components/Spacer"
import ArtistCard from '../../components/artistCard'

const Index = () => {
  const favoriteArtists = [
    {
      artistName: "Juice WRLD",
      artistGeneres: ["Rap", "Atlanta Rap"]
    },
    {
      artistName: "Juice WRLD",
      artistGeneres: ["Rap", "Atlanta Rap"]
    },
    {
      artistName: "Juice WRLD",
      artistGeneres: ["Rap", "Atlanta Rap"]
    },
    {
      artistName: "Artist 4",
      artistGeneres: ["Pop", "Indie"]
    },
    {
      artistName: "Artist 5",
      artistGeneres: ["Rock", "Metal"]
    },
    {
      artistName: "Artist 6",
      artistGeneres: ["Jazz", "Blues"]
    },
    {
      artistName: "Artist 7",
      artistGeneres: ["Electronic", "Dance"]
    },
    {
      artistName: "Artist 8",
      artistGeneres: ["R&B", "Soul"]
    }
  ]

  return (
    <ThemedView safe={true} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Spacer height={20}/>
        <Image source={undefinedProfile} style={styles.profile} />
        <ThemedText style={styles.profileName}>
          Wilson Rodriguez
        </ThemedText>
        <Spacer height={20}/>

        <View style={styles.favoriteArtistsSection}>
          <ThemedText style={styles.subTitle}>
            Favorite Artists 1
          </ThemedText>
          <Spacer height={5} />
          <ScrollView style={styles.artistCardsScrollView} contentContainerStyle={styles.artistCardsContent}>
            {favoriteArtists.map(({artistName, artistGeneres}, index)=>(
              <ArtistCard key={`fav1-${index}`} artistName={artistName} artistGenres={artistGeneres}/>
            ))}
          </ScrollView>
        </View>

        <Spacer height={30}/>

        <View style={styles.favoriteArtistsSection}>
          <ThemedText style={styles.subTitle}>
            Favorite Tracks
          </ThemedText>
          <Spacer height={5} />
          <ScrollView style={styles.artistCardsScrollView} contentContainerStyle={styles.artistCardsContent}>
            {favoriteArtists.map(({artistName, artistGeneres}, index)=>(
              <ArtistCard key={`fav2-${index}`} artistName={artistName} artistGenres={artistGeneres}/>
            ))}
          </ScrollView>
        </View>
        <Spacer height={50}/>
      </ScrollView>
    </ThemedView>
  )
}

export default Index

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "flex-start",
  },
  scrollViewContent: {
    alignItems: 'center',
    paddingBottom: 50,
  },
  profile:{
    width: 120,
    height: 120,
    borderRadius: 100,
    marginVertical: 20
  },
  profileName:{
    fontSize: 24,
    fontWeight: 'bold'
  },
  favoriteArtistsSection: {
    width: '83%',
    alignItems: 'flex-start',
  },
  subTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    fontStyle: 'italic'
  },
  artistCardsScrollView: {
    width: '100%',
    maxHeight: 250,
  },
  artistCardsContent: {
    gap: 20,
    paddingRight: 20,
  }
})
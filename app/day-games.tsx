import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DayGamesScreen() {
  const { dayId, dayName, games } = useLocalSearchParams();
  const parsedGames = games ? JSON.parse(decodeURIComponent(games as string)) : [];

  const handleGamePress = (gameId: number) => {
    const routes = {
      1: '/game_1',
      2: '/game_2',
      3: '/game_3',
      4: '/game_4',
      5: '/game_5',
      6: '/game_6',
      7: '/game_7',
      8: '/game_8',
      9: '/game_9',
      10: '/game_10',
      11: '/game_11',
    };

    const route = routes[gameId];
    if (route) {
      router.push({
        pathname: route,
        params: { 
          dayId: dayId?.toString(),
          dayName 
        }
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>{dayName}</Text>
      </View>

      <View style={styles.content}>
        <ScrollView contentContainerStyle={styles.gamesGrid}>
          {parsedGames.map((game: any) => (
            <TouchableOpacity
              key={game.id}
              style={styles.gameCard}
              onPress={() => handleGamePress(game.id)}
            >
              <Image source={{ uri: game.image }} style={styles.gameImage} />
              <View style={[styles.colorBar, { backgroundColor: game.color }]} />
              <Text style={styles.gameName}>{game.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E31E24',
  },
  headerContainer: {
    padding: 25,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  gamesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 25,
    paddingBottom: 40, // Add extra padding at bottom for scrolling
  },
  gameCard: {
    width: '48%',
    aspectRatio: 1.2,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    position: 'relative',
  },
  gameImage: {
    width: '60%',
    height: '60%',
    resizeMode: 'contain',
  },
  colorBar: {
    width: '100%',
    height: 4,
    marginVertical: 13, // Add space above and below line
  },
  gameName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginTop: 0, // Add some space after the line
  },
});

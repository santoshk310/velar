import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Game } from '../types/api';

type GameCardProps = {
  game: Game;
  onPress: () => void;
};

export default function GameCard({ game, onPress }: GameCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image 
        source={{ uri: game.image }} 
        style={styles.image}
        resizeMode="cover"
      />
      <View style={[styles.colorBar, { backgroundColor: game.color }]} />
      <Text style={styles.name}>{game.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    width: '47%',
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  image: {
    width: '100%',
    height: 120,
  },
  colorBar: {
    height: 4,
    width: '100%',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    padding: 12,
    textAlign: 'center',
  },
});

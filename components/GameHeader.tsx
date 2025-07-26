import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface GameHeaderProps {
  dayName: string;
  gameName: string;
  balance: string;
}

export default function GameHeader({ dayName, gameName, balance }: GameHeaderProps) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.headerLeft}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>{dayName} - {gameName}</Text>
      </View>
      <View style={styles.balanceContainer}>
        <MaterialCommunityIcons name="wallet" size={20} color="white" style={styles.walletIcon} />
        <Text style={styles.balanceAmount}>{balance}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    marginRight: 15,
  },
  headerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletIcon: {
    marginRight: 5,
  },
  balanceAmount: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

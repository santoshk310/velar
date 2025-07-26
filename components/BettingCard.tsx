import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Game } from '../types/api';
import AlertModal from './AlertModal';

interface BettingCardProps {
  name: string;
  openTime: string;
  closeTime: string;
  winNumber: string;
  games: Game[];
}

export default function BettingCard({ 
  name, 
  openTime, 
  closeTime, 
  winNumber, 
  games 
}: BettingCardProps) {
  const [showAlert, setShowAlert] = useState(false);

  const getBettingStatus = () => {
    const now = new Date();
    const [openHours, openMinutes] = openTime.split(':').map(Number);
    const [closeHours, closeMinutes] = closeTime.split(':').map(Number);
    
    const openDateTime = new Date();
    openDateTime.setHours(openHours, openMinutes, 0);
    
    const closeDateTime = new Date();
    closeDateTime.setHours(closeHours, closeMinutes, 0);

    if (now < openDateTime) {
      return { text: 'Betting is running', isActive: true };
    } else if (now >= openDateTime && now <= closeDateTime) {
      return { text: 'Close is Running', isActive: true };
    } else {
      return { text: 'Betting is closed for today', isActive: false };
    }
  };

  const status = getBettingStatus();

  const handleCardPress = () => {
    if (!status.isActive) {
      setShowAlert(true);
    } else {
      router.push({
        pathname: '/day-games',
        params: { 
          games: encodeURIComponent(JSON.stringify(games)),
          dayName: name
        }
      });
    }
  };

  return (
    <>
      <TouchableOpacity 
        style={styles.card}
        onPress={handleCardPress}
        activeOpacity={!status.isActive ? 0.8 : 0.6}
      >
        <View style={styles.header}>
          <Text style={styles.timeText}>Open: {openTime}</Text>
          <Text style={styles.timeText}>Close: {closeTime}</Text>
        </View>
        
        <View style={styles.content}>
          <View style={styles.nameContainer}>
            <View>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.gameId}>{winNumber}</Text>
            </View>
            {!status.isActive ? (
              <Feather name="x-circle" size={24} color="#E31E24" />
            ) : (
              <Feather name="play-circle" size={24} color="#4CAF50" />
            )}
          </View>
          
          <Text style={[styles.status, !status.isActive && styles.closedStatus]}>
            {status.text}
          </Text>
        </View>
      </TouchableOpacity>

      <AlertModal
        visible={showAlert}
        onClose={() => setShowAlert(false)}
        message="Betting is closed for today"
      />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    backgroundColor: '#E31E24',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  content: {
    padding: 15,
  },
  gameId: {
    color: '#E31E24',
    fontSize: 14,
    marginTop: 4,
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  status: {
    fontSize: 14,
    color: '#4CAF50',
  },
  closedStatus: {
    color: '#E31E24',
  },
});

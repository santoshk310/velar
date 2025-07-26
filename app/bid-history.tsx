import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BidHistoryCard from '../components/BidHistoryCard';
import { API_DOMAIN } from '../config/api';
import { useAuth } from '../contexts/AuthContext';

export default function BidHistoryScreen() {
  const { authData } = useAuth();
  const [bets, setBets] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBets = async () => {
    try {
      const response = await fetch(`${API_DOMAIN}/api/bets/`, {
        headers: {
          'Authorization': `Bearer ${authData.accessToken}`,
        },
      });
      const data = await response.json();
      setBets(data);
    } catch (error) {
      console.error('Failed to fetch bets:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBets();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchBets();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Bid History</Text>
      </View>

      <View style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#E31E24']}
            />
          }
        >
          {bets.flatMap((bet: any) => 
            bet.numbers.map((numberData: any) => (
              <BidHistoryCard
                key={numberData.id}
                marketName={bet.market_name}
                betType={bet.bet_type}
                gameName={bet.game_name}
                number={numberData}
                createdAt={bet.created_at}
              />
            ))
          )}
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
  backButton: {
    marginRight: 15,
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
  scrollView: {
    padding: 20,
  },
});

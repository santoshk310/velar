import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LoadingOverlay from '../components/LoadingOverlay';
import { useAuth } from '../contexts/AuthContext';
import { getGameRatios } from '../services/gameRatios';
import { GameRatio } from '../types/gameRatio';

export default function GameRatiosScreen() {
  const { authData } = useAuth();
  const [ratios, setRatios] = useState<GameRatio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRatios();
  }, []);

  const loadRatios = async () => {
    try {
      const data = await getGameRatios(authData.accessToken);
      setRatios(data);
    } catch (error) {
      console.error('Failed to load ratios:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRatiosByType = (type: string) => {
    return ratios.filter(ratio => ratio.game_type_name === type);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Game Rate</Text>
      </View>

      <ScrollView style={styles.content}>
        {['Game', 'Starline', 'Jackpot'].map((type) => (
          <View key={type} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                {type} Win Ratio for All Bids
              </Text>
            </View>
            
            {getRatiosByType(type).map((ratio) => (
              <View key={ratio.id} style={styles.ratioCard}>
                <Text style={styles.ratioText}>
                  {ratio.game_name}: 10 ka {ratio.win_prize}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>

      {loading && <LoadingOverlay />}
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
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    backgroundColor: '#E31E24',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  sectionTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  ratioCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
  },
  ratioText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

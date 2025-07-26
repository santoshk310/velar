import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LoadingOverlay from '../components/LoadingOverlay';
import { useAuth } from '../contexts/AuthContext';
import { getTimeTable } from '../services/timeTable';
import { TimeTableEntry } from '../types/timeTable';

export default function TimeTableScreen() {
  const { authData } = useAuth();
  const [timeTable, setTimeTable] = useState<TimeTableEntry[]>([]); // Initialize as empty array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTimeTable();
  }, []);

  const loadTimeTable = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTimeTable(authData.accessToken);
      if (Array.isArray(data)) {
        setTimeTable(data);
      } else {
        setError('Invalid data format received');
      }
    } catch (error) {
      console.error('Failed to load time table:', error);
      setError('Failed to load time table');
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}>
            <Feather name="arrow-left" size={28} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Time Table</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Time Table</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.tableHeader}>
          <Text style={styles.columnHeader}>Game Name</Text>
          <Text style={styles.columnHeader}>Open Time</Text>
          <Text style={styles.columnHeader}>Close Time</Text>
        </View>

        {timeTable.map((entry, index) => (
          <View key={index} style={styles.tableRow}>
            <Text style={styles.gameName}>{entry.name}</Text>
            <Text style={styles.timeText}>{entry.open_time}</Text>
            <Text style={styles.timeText}>{entry.close_time}</Text>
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
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#E31E24',
    padding: 15,
    marginBottom: 10,
    marginHorizontal: 15,
    marginTop: 20,
    borderRadius: 8,
  },
  columnHeader: {
    flex: 1,
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  gameName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  timeText: {
    flex: 1,
    fontSize: 14,
    textAlign: 'center',
  },
  errorText: {
    color: '#E31E24',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
});

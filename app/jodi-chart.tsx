import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { extractJodiNumber, getWinResults } from '../services/winResults';

const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const WEEKDAY_MAP = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

interface ChartResult {
  number: string;
  color: string;
}

export default function JodiChartScreen() {
  const params = useLocalSearchParams();
  const { authData } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<ChartResult[][]>([]);
  
  const dayId = params.dayId ? parseInt(params.dayId as string) : null;
  const dayName = params.dayName as string;

  const loadChartData = async () => {
    if (!dayId) return;
    
    setLoading(true);
    try {
      const results = await getWinResults(dayId, authData.accessToken);
      if (Array.isArray(results)) {
        // Sort by date ascending (oldest first)
        const sortedResults = results.sort((a, b) => 
          new Date(a.result_date).getTime() - new Date(b.result_date).getTime()
        );

        // Group by weeks
        const weeklyData: ChartResult[][] = [];
        let currentWeek: ChartResult[] = Array(7).fill({ number: '**', color: '#000000' });
        let weekStartDate: Date | null = null;

        sortedResults.forEach(result => {
          const resultDate = new Date(result.result_date);
          
          if (!weekStartDate || 
              Math.floor((resultDate.getTime() - weekStartDate.getTime()) / (24 * 60 * 60 * 1000)) >= 7) {
            if (currentWeek.some(item => item.number !== '**')) {
              weeklyData.push([...currentWeek]);
            }
            currentWeek = Array(7).fill({ number: '**', color: '#000000' });
            weekStartDate = new Date(resultDate);
            weekStartDate.setDate(weekStartDate.getDate() - weekStartDate.getDay() + 1);
          }

          const dayIndex = WEEKDAY_MAP[result.short_name];
          if (dayIndex !== undefined) {
            currentWeek[dayIndex] = {
              number: extractJodiNumber(result.win_number),
              color: result.color
            };
          }
        });

        if (currentWeek.some(item => item.number !== '**')) {
          weeklyData.push(currentWeek);
        }

        // Don't reverse the array - keep chronological order (oldest first)
        setChartData(weeklyData);
      }
    } catch (error) {
      console.error('Failed to load chart data:', error);
      setError('Failed to load chart data');
    } finally {
      setLoading(false);
    }
  };

  const renderCell = (data: ChartResult) => (
    <Text style={[
      styles.numberText,
      { color: data.color },
      data.number !== '**' && styles.boldText
    ]}>
      {data.number}
    </Text>
  );

  useEffect(() => {
    loadChartData();
  }, [dayId]);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>{dayName} Chart</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.weekdaysHeader}>
          {WEEKDAYS.map(day => (
            <Text key={day} style={styles.weekdayText}>{day}</Text>
          ))}
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#E31E24" />
          </View>
        ) : (
          <ScrollView style={styles.scrollContainer}>
            {chartData.map((week, weekIndex) => (
              <View key={weekIndex} style={styles.row}>
                {week.map((cell, dayIndex) => (
                  <View key={`${weekIndex}-${dayIndex}`} style={styles.cell}>
                    {renderCell(cell)}
                  </View>
                ))}
              </View>
            ))}
          </ScrollView>
        )}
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
    padding: 15,
  },
  weekdaysHeader: {
    flexDirection: 'row',
    backgroundColor: '#FFD700',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  weekdayText: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '700',
    color: '#333',
  },
  scrollContainer: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cell: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: '#eee',
  },
  numberText: {
    fontSize: 16,
  },
  boldText: {
    fontWeight: '700',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    padding: 20,
  },
  errorText: {
    textAlign: 'center',
    color: 'red',
    padding: 20,
  },
});

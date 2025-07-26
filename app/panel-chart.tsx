import { Feather } from '@expo/vector-icons';
import { endOfWeek, format, startOfWeek } from 'date-fns';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LoadingOverlay from '../components/LoadingOverlay';
import { API_DOMAIN } from '../config/api';
import { useAuth } from '../contexts/AuthContext';

const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

interface PanelNumber {
  first: string;
  middle: string;
  last: string;
  color: string;
}

interface WeekData {
  startDate: string;
  endDate: string;
  days: (PanelNumber | null)[];
}

export default function PanelChartScreen() {
  const { dayId, dayName } = useLocalSearchParams();
  const { authData } = useAuth();
  const [loading, setLoading] = useState(true);
  const [weeklyData, setWeeklyData] = useState<WeekData[]>([]);

  const splitNumber = (winNumber: string): PanelNumber | null => {
    if (!winNumber || winNumber === '***-**-***') return null;
    const [first, middle, last] = winNumber.split('-');
    return {
      first: first || '***',
      middle: middle || '**',
      last: last || '***'
    };
  };

  const groupByWeek = (results: any[]) => {
    const sortedResults = results.sort((a, b) => 
      new Date(a.result_date).getTime() - new Date(b.result_date).getTime()
    );
    
    const weeks: { [key: string]: any[] } = {};
    
    sortedResults.forEach(result => {
      const date = new Date(result.result_date);
      // Set weekStartsOn to 1 (Monday)
      const weekStart = startOfWeek(date, { weekStartsOn: 1 });
      const weekKey = format(weekStart, 'yyyy-MM-dd');
      
      if (!weeks[weekKey]) {
        weeks[weekKey] = Array(7).fill(null);
      }
      
      const dayIndex = WEEKDAYS.indexOf(result.short_name.toUpperCase());
      if (dayIndex !== -1) {
        weeks[weekKey][dayIndex] = {
          ...splitNumber(result.win_number),
          color: result.color
        };
      }
    });

    return Object.entries(weeks)
      .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
      .map(([weekStart, days]) => ({
        startDate: weekStart,
        // Use weekStartsOn: 1 for endOfWeek as well
        endDate: format(endOfWeek(new Date(weekStart), { weekStartsOn: 1 }), 'yyyy-MM-dd'),
        days
      }));
  };

  const loadPanelData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_DOMAIN}/api/win-results/?day=${dayId}`, {
        headers: { 'Authorization': `Bearer ${authData.accessToken}` }
      });
      const data = await response.json();
      setWeeklyData(groupByWeek(data));
    } catch (error) {
      console.error('Failed to load panel data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPanelData();
  }, [dayId]);

  const renderPanelNumber = (panel: PanelNumber | null) => {
    if (!panel) return <Text style={styles.emptyCell}>**</Text>;
    
    const leftDigits = panel.first.split('');
    const rightDigits = panel.last.split('');
    
    return (
      <View style={styles.panelContainer}>
        <View style={styles.panelRow}>
          <View style={styles.sideDigits}>
            {leftDigits.map((digit, index) => (
              <Text key={index} style={[styles.digitText, { color: panel.color }]}>
                {digit}
              </Text>
            ))}
          </View>
          
          <Text style={[styles.middleNumber, { color: panel.color }]}>
            {panel.middle}
          </Text>
          
          <View style={styles.sideDigits}>
            {rightDigits.map((digit, index) => (
              <Text key={index} style={[styles.digitText, { color: panel.color }]}>
                {digit}
              </Text>
            ))}
          </View>
        </View>
      </View>
    );
  };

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
        <View style={styles.tableContainer}>
          <View style={styles.tableHeader}>
            <Text style={styles.dateHeader}>Date</Text>
            {WEEKDAYS.map((day, index) => (
              <Text key={day} style={[
                styles.dayHeader,
                index === WEEKDAYS.length - 1 && styles.noBorder
              ]}>
                {day}
              </Text>
            ))}
          </View>

          <ScrollView style={styles.tableContent}>
            {weeklyData.map((week, index) => (
              <View key={index} style={styles.weekRow}>
                <View style={styles.dateColumn}>
                  <Text style={styles.dateText}>{format(new Date(week.startDate), 'dd-MM-yyyy')}</Text>
                  <Text style={styles.dateText}>TO</Text>
                  <Text style={styles.dateText}>{format(new Date(week.endDate), 'dd-MM-yyyy')}</Text>
                </View>
                {week.days.map((panel, dayIndex) => (
                  <View key={dayIndex} style={[
                    styles.dayCell,
                    dayIndex === WEEKDAYS.length - 1 && styles.noBorder
                  ]}>
                    {renderPanelNumber(panel)}
                  </View>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>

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
    padding: 15,
  },
  tableContainer: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#FFD700',
    borderBottomWidth: 1,
    borderBottomColor: '#999',
  },
  dateHeader: {
    width: 60, // Reduced from 80
    fontWeight: '700',
    textAlign: 'center',
    padding: 6, // Reduced padding
    borderRightWidth: 1,
    borderRightColor: '#999',
    fontSize: 11, // Reduced font size
  },
  dayHeader: {
    flex: 1,
    fontWeight: '700',
    textAlign: 'center',
    padding: 6,
    borderRightWidth: 1,
    borderRightColor: '#999',
  },
  weekRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#999',
  },
  dateColumn: {
    width: 60, // Reduced from 80
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#999',
    padding: 5, // Reduced padding
  },
  dateText: {
    fontSize: 7, // Reduced from 10
    color: '#666',
  },
  dayCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6, // Reduced padding
    borderRightWidth: 1,
    borderRightColor: '#999',
  },
  noBorder: {
    borderRightWidth: 0,
  },
  panelContainer: {
    width: '100%',
    alignItems: 'center',
    
  },
  panelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  
  },
  sideDigits: {
    alignItems: 'center',
  },
  digitText: {
    fontSize: 12,
    lineHeight: 14,
  },
  middleNumber: {
    fontSize: 12,
    fontWeight: '700',
    padding: 4,
    alignSelf: 'center',
  },
  emptyCell: {
    fontSize: 14,
    color: '#666',
  },
});

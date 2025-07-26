import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ChartRow from '../components/ChartRow';
import { useDayStore } from '../stores/dayStore';

export default function ChartScreen() {
  const days = useDayStore(state => state.days);

  const handleJodiPress = (day: Day) => {
    if (!day?.id) {
      console.error('No day ID available');
      return;
    }
    
    router.push({
      pathname: '/jodi-chart',
      params: { 
        dayId: day.id.toString(),
        dayName: day.name
      }
    });
  };

  const handlePanelPress = (day: Day) => {
    router.push({
      pathname: '/panel-chart',
      params: { 
        dayId: day.id.toString(),
        dayName: day.name
      }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Chart</Text>
      </View>

      <ScrollView style={styles.content}>
        {days.map((day) => (
          <ChartRow
            key={day.name}
            dayName={day.name}
            onJodiPress={() => handleJodiPress(day)}
            onPanelPress={() => handlePanelPress(day)}
          />
        ))}
      </ScrollView>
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
    paddingTop: 20,
  },
});

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type ChartRowProps = {
  dayName: string;
  onJodiPress: () => void;
  onPanelPress: () => void;
};

export default function ChartRow({ dayName, onJodiPress, onPanelPress }: ChartRowProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.dayName}>{dayName}</Text>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={styles.button} 
          onPress={onJodiPress}
        >
          <Text style={styles.buttonText}>Jodi</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, styles.buttonMargin]} 
          onPress={onPanelPress}
        >
          <Text style={styles.buttonText}>Panel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  buttonsContainer: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: '#E31E24',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  buttonMargin: {
    marginLeft: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
});

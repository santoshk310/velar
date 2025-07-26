import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import BetConfirmationDialog from '../components/BetConfirmationDialog';
import ErrorDialog from '../components/ErrorDialog';
import SuccessDialog from '../components/SuccessDialog';
import { API_DOMAIN } from '../config/api';
import { useAuth } from '../contexts/AuthContext';
import { getDayIdByName } from '../services/days';

interface RouteParams {
  dayId: string;
  dayName: string;
}

const Game2Screen = () => {
  const params = useLocalSearchParams<RouteParams>();
  const dayId = getDayIdByName(params.dayName);
  const { authData } = useAuth();

  const [selectedType, setSelectedType] = useState<'open' | 'close'>('open');
  const [points, setPoints] = useState('');
  const [bets, setBets] = useState<{ [key: string]: number }>({});
  const [balance, setBalance] = useState<string>('0');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Add game name
  const gameName = "Single Digit Bulk";

  const handleNumberPress = (number: string) => {
    if (!points || isNaN(Number(points))) {
      setErrorMessage('Please enter valid points');
      setShowError(true);
      return;
    }

    const currentPoints = bets[number] || 0;
    const newPoints = currentPoints + Number(points);

    setBets(prev => ({
      ...prev,
      [number]: newPoints
    }));
    // Not clearing points anymore to allow reuse
  };

  const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']; // Reordered with 0 at end

  const fetchBalance = async () => {
    try {
      const response = await fetch(`${API_DOMAIN}/api/balance/`, {
        headers: { 'Authorization': `Bearer ${authData.accessToken}` },
      });
      const data = await response.json();
      setBalance(data.balance);
    } catch (error) {
      console.error('Failed to fetch balance:', error);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  const totalPoints = Object.values(bets).reduce((sum, points) => sum + points, 0);
  const totalBets = Object.keys(bets).length;

  const handleSubmit = () => {
    if (totalPoints > Number(balance)) {
      setErrorMessage('Insufficient balance');
      setShowError(true);
      return;
    }
    setShowConfirmation(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.headerLeft}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}>
            <Feather name="arrow-left" size={28} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerText}>{params.dayName} - Single Digit Bulk</Text>
        </View>
        <View style={styles.balanceContainer}>
          <MaterialCommunityIcons name="wallet" size={20} color="white" style={styles.walletIcon} />
          <Text style={styles.balanceAmount}>{balance}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.inputContainer}>
          <View style={styles.inputRow}>
            <Text style={styles.label}>Select game type</Text>
            <View style={styles.inputFieldContainer}>
              <Picker
                selectedValue={selectedType}
                onValueChange={setSelectedType}
                style={styles.picker}
              >
                <Picker.Item label="Open" value="open" />
                <Picker.Item label="Close" value="close" />
              </Picker>
              
            </View>
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.label}>Enter points</Text>
            <View style={styles.inputFieldContainer}>
              <TextInput
                style={styles.input}
                value={points}
                onChangeText={setPoints}
                placeholder="Points"
                keyboardType="number-pad"
              />
              <Feather name="chevron-right" size={20} color="#666" />
            </View>
          </View>
        </View>

        <View style={styles.keypadContainer}>
          {numbers.slice(0, 9).map((number) => (
            <TouchableOpacity
              key={number}
              style={styles.numberButton}
              onPress={() => handleNumberPress(number)}
            >
              {bets[number] && (
                <Text style={styles.pointsText}>{bets[number]}</Text>
              )}
              <Text style={styles.numberText}>{number}</Text>
            </TouchableOpacity>
          ))}
          <View style={styles.zeroButtonContainer}>
            <TouchableOpacity
              style={[styles.numberButton, styles.zeroButton]}
              onPress={() => handleNumberPress('0')}
            >
              {bets['0'] && (
                <Text style={styles.pointsText}>{bets['0']}</Text>
              )}
              <Text style={styles.numberText}>0</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Bids: {totalBets}</Text>
            <Text style={styles.summaryText}>Points: {totalPoints}</Text>
            <TouchableOpacity 
              style={styles.submitButton}
              onPress={handleSubmit}
            >
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <BetConfirmationDialog
        visible={showConfirmation}
        dayName={params.dayName}
        bets={Object.entries(bets).map(([number, points]) => ({
          id: Date.now(),
          digit: number,
          points: points.toString(),
          type: selectedType,
        }))}
        currentBalance={Number(balance)}
        gameId={2}
        dayId={dayId!}
        accessToken={authData.accessToken}
        onCancel={() => setShowConfirmation(false)}
        onConfirm={() => setShowConfirmation(false)}
        onSuccess={() => {
          fetchBalance();
          setBets({});
          setShowSuccess(true);
        }}
        onError={(error) => {
          setErrorMessage(error);
          setShowError(true);
        }}
      />

      <SuccessDialog 
        visible={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          router.back();
        }}
      />

      <ErrorDialog
        visible={showError}
        message={errorMessage}
        onClose={() => setShowError(false)}
      />
    </View>
  );
}

// Explicitly mark this as a client component for Expo Router
Game2Screen.getInitialProps = () => ({});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E31E24',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    backgroundColor: '#E31E24', // Ensured red background matches game_1
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 15,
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
  content: {
    flex: 1,
    backgroundColor: 'white',  // White background for content
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 15,
  },
  inputContainer: {
    padding: 15,
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    width: 120,
  },
  inputFieldContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginLeft: 30,
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },
  picker: {
    flex: 1,
    height: 50,
  },
  keypadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 15,
  },
  numberButton: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#E31E24', // Red background
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    position: 'relative',
  },
  zeroButtonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  zeroButton: {
    width: '30%',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#E31E24',
    paddingHorizontal: 0,
    marginTop: 'auto',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333', // Black text for summary
  },
  submitButton: {
    backgroundColor: '#E31E24',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  pointsText: {
    position: 'absolute',
    top: 5,
    right: 5,
    color: 'white', // White text for points
    fontSize: 12,
    fontWeight: '500',
  },
  numberText: {
    color: 'white', // White text for numbers
    fontSize: 24,
    fontWeight: '600',
  },
  // ...rest of existing styles...
});

export default Game2Screen;

import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BetConfirmationDialog from '../components/BetConfirmationDialog';
import SuccessDialog from '../components/SuccessDialog';
import { API_DOMAIN } from '../config/api';
import { useAuth } from '../contexts/AuthContext';
import { getDayIdByName } from '../services/days';

interface Bet {
  id: number;
  digit: string;
  points: string;
  type: 'open' | 'close';
}

interface RouteParams {
  dayId: string;
  dayName: string;
}

export default function Game1Screen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<RouteParams>();
  const dayId = getDayIdByName(params.dayName);
  
  // Log for debugging
  console.log('DayName:', params.dayName, 'DayId:', dayId);

  const { authData } = useAuth();
  const [selectedType, setSelectedType] = useState<'open' | 'close'>('open');
  const [digit, setDigit] = useState('');
  const [points, setPoints] = useState('');
  const [bets, setBets] = useState<Bet[]>([]);
  const [balance, setBalance] = useState<string>('0');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const fetchBalance = async () => {
    try {
      const response = await fetch(`${API_DOMAIN}/api/balance/`, {
        headers: {
          'Authorization': `Bearer ${authData.accessToken}`,
        },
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

  const handleAddBet = () => {
    if (!digit || !points || isNaN(Number(digit)) || isNaN(Number(points))) {
      return;
    }
    if (digit.length !== 1 || Number(digit) > 9) {
      return;
    }
    
    const newBet: Bet = {
      id: Date.now(),
      digit,
      points,
      type: selectedType,
    };
    
    setBets(prev => [...prev, newBet]);
    setDigit('');
    setPoints('');
  };

  const handleDeleteBet = (id: number) => {
    setBets(prev => prev.filter(bet => bet.id !== id));
  };

  const totalPoints = bets.reduce((sum, bet) => sum + Number(bet.points), 0);

  const handleSpecialMode = () => {
    router.push({
      pathname: '/game_1_special',
      params: { 
        dayId: dayId?.toString(),
        dayName: params.dayName 
      }
    });
  };

  const handleSubmit = () => {
    if (!dayId) {
      console.error('Invalid day ID');
      // You might want to show an error message to the user here
      return;
    }
    setShowConfirmation(true);
  };

  const handleBetSuccess = () => {
    setShowConfirmation(false);
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    // Navigate back to games page
    router.back();
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <View style={styles.headerLeft}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}>
              <Feather name="arrow-left" size={28} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerText}>{params.dayName} - Single Digit</Text>
          </View>
          <View style={styles.balanceContainer}>
            <MaterialCommunityIcons name="wallet" size={20} color="white" style={styles.walletIcon} />
            <Text style={styles.balanceAmount}>{balance}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.modeSelector}>
            <TouchableOpacity 
              style={[styles.modeButton, styles.modeButtonActive]}
            >
              <Text style={[styles.modeButtonText, styles.modeButtonTextActive]}>EASY MODE</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.modeButton}
              onPress={handleSpecialMode}
            >
              <Text style={styles.modeButtonText}>SPECIAL MODE</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.inputRow}>
              <Text style={styles.label}>Select game type:</Text>
              <View style={styles.pickerContainer}>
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
              <Text style={styles.label}>Enter Single Digit:</Text>
              <TextInput
                style={styles.input}
                value={digit}
                onChangeText={setDigit}
                placeholder="Ank"
                keyboardType="number-pad"
                maxLength={1}
              />
            </View>

            <View style={styles.inputRow}>
              <Text style={styles.label}>Enter points:</Text>
              <TextInput
                style={styles.input}
                value={points}
                onChangeText={setPoints}
                placeholder="Point"
                keyboardType="number-pad"
              />
            </View>

            <TouchableOpacity 
              style={styles.addButton}
              onPress={handleAddBet}
            >
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.tableContainer}>
            <View style={styles.tableHeader}>
              <Text style={styles.columnHeader}>Ank</Text>
              <Text style={styles.columnHeader}>Point</Text>
              <Text style={styles.columnHeader}>Type</Text>
              <Text style={styles.columnHeader}>Delete</Text>
            </View>

            {bets.map(bet => (
              <View key={bet.id} style={styles.tableRow}>
                <Text style={styles.cellText}>{bet.digit}</Text>
                <Text style={styles.cellText}>{bet.points}</Text>
                <Text style={styles.cellText}>{bet.type}</Text>
                <View style={styles.deleteCell}>
                  <TouchableOpacity onPress={() => handleDeleteBet(bet.id)}>
                    <Feather name="trash-2" size={20} color="#E31E24" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.divider} />
            <View style={styles.summary}>
              <Text style={styles.summaryText}>Bids: {bets.length}</Text>
              <Text style={styles.summaryText}>Points: {totalPoints}</Text>
              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      <BetConfirmationDialog
        visible={showConfirmation}
        dayName={params.dayName}
        bets={bets}
        currentBalance={Number(balance)}
        gameId={1}
        dayId={dayId!} // We can safely use ! here because we check in handleSubmit
        accessToken={authData.accessToken}
        onCancel={() => setShowConfirmation(false)}
        onConfirm={() => setShowConfirmation(false)}
        onSuccess={handleBetSuccess}
        onError={(error) => {
          console.error(error);
        }}
      />

      <SuccessDialog 
        visible={showSuccess}
        onClose={handleSuccessClose}
      />
    </>
  );
}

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
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 15,
  },
  modeSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    padding: 5,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  modeButtonActive: {
    backgroundColor: '#E31E24',
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  modeButtonTextActive: {
    color: 'white',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: '#333',
    width: 120, // Fixed width for labels
    marginRight: 10,
  },
  pickerContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  picker: {
    height: 50,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#E31E24',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  tableContainer: {
    flex: 1,
    
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  columnHeader: {
    flex: 1,
    fontWeight: '600',
    textAlign: 'center',
    padding: 10,
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    padding:10,
  },
  cellText: {
    flex: 1,
    textAlign: 'center',
    padding: 12,
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  deleteCell: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: '600',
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
  footer: {
    backgroundColor: 'white',
    paddingTop: 15,
    paddingBottom: 20, // Add padding at bottom
  },
});

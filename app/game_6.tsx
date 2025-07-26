import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { format } from 'date-fns';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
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

export default function Game6Screen() {
  const params = useLocalSearchParams<{ dayId: string; dayName: string }>();
  const dayId = getDayIdByName(params.dayName);
  const { authData } = useAuth();
  
  const [selectedType, setSelectedType] = useState<'open' | 'close'>('open');
  const [points, setPoints] = useState('');
  const [isOdd, setIsOdd] = useState(false);
  const [isEven, setIsEven] = useState(false);
  const [bets, setBets] = useState<Bet[]>([]);
  const [balance, setBalance] = useState<string>('0');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const currentDate = format(new Date(), 'dd MMM yyyy');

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

  const handleOddToggle = () => {
    setIsOdd(true);
    setIsEven(false);
  };

  const handleEvenToggle = () => {
    setIsEven(true);
    setIsOdd(false);
  };

  const handleAddBet = () => {
    if (!points || isNaN(Number(points))) return;
    if (!isOdd && !isEven) return;

    const digits = Array.from({ length: 10 }, (_, i) => i.toString());
    const selectedDigits = digits.filter(d => 
      isOdd ? Number(d) % 2 === 1 : Number(d) % 2 === 0
    );

    // Instead of replacing all bets, merge with existing ones
    const timestamp = Date.now();
    const newBets = selectedDigits.map((digit, index) => ({
      id: timestamp + index,
      digit,
      points,
      type: selectedType,
    }));

    // Remove any existing bets for these digits and add new ones
    // const otherBets = bets.filter(bet => !selectedDigits.includes(bet.digit));
    // setBets([...otherBets, ...newBets]);
    setBets(newBets);

    setPoints('');
  };

  const handleDeleteBet = (id: number) => {
    setBets(prev => prev.filter(bet => bet.id !== id));
  };

  const totalPoints = bets.reduce((sum, bet) => sum + Number(bet.points), 0);

  const handleSubmit = () => {
    if (!dayId) return;
    if (totalPoints > Number(balance)) {
      alert('Insufficient balance');
      return;
    }
    setShowConfirmation(true);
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
            <Text style={styles.headerText}>{params.dayName} - Odd/Even</Text>
          </View>
          <View style={styles.balanceContainer}>
            <MaterialCommunityIcons name="wallet" size={20} color="white" style={styles.walletIcon} />
            <Text style={styles.balanceAmount}>{balance}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.dateTypeRow}>
            <View style={styles.dateContainer}>
              <Feather name="calendar" size={20} color="#666" />
              <Text style={styles.dateText}>{currentDate}</Text>
            </View>
            <View style={styles.typeContainer}>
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

          <View style={styles.checkboxContainer}>
            <TouchableOpacity 
              style={[styles.checkbox, isOdd && styles.checkboxSelected]}
              onPress={handleOddToggle}
            >
              <Text style={[styles.checkboxText, isOdd && styles.checkboxTextSelected]}>Odd Digit</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.checkbox, isEven && styles.checkboxSelected]}
              onPress={handleEvenToggle}
            >
              <Text style={[styles.checkboxText, isEven && styles.checkboxTextSelected]}>Even Digit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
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
              <Text style={styles.columnHeader}>Digit</Text>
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
        gameId={6}
        dayId={dayId!}
        accessToken={authData.accessToken}
        onCancel={() => setShowConfirmation(false)}
        onConfirm={() => setShowConfirmation(false)}
        onSuccess={() => {
          setShowConfirmation(false);
          setShowSuccess(true);
          fetchBalance();
        }}
        onError={(error) => {
          console.error(error);
        }}
      />

      <SuccessDialog 
        visible={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          router.back();
        }}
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
  dateTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
  },
  dateText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  typeContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  picker: {
    height: 45,
    color: '#333',
  },
  checkboxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  checkbox: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#E31E24',
    borderColor: '#E31E24',
  },
  checkboxText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  checkboxTextSelected: {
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
    width: 120,
    marginRight: 10,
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
    padding: 10,
  },
  cellText: {
    flex: 1,
    textAlign: 'center',
    padding: 12,
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  deleteCell: {
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    backgroundColor: 'white',
    paddingTop: 15,
    paddingBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginBottom: 15,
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
});
